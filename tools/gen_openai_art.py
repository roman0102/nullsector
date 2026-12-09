#!/usr/bin/env python3
"""
NULLSECTOR — Hollowcore-Style OpenAI Images API 2D Asset Pipeline
Reads declarative JSON job specs (`tools/specs/*.json`), calls OpenAI Images API:
  - `/v1/images/generations` for Stage 1 concept paintings & standalone icons
  - `/v1/images/edits` (multipart/form-data) passing Stage 1 concept paintings as
    reference images so every floor, wall, sign, and portrait stays 100% style-locked!

Post-processes outputs deterministically with Pillow to satisfy Kirino Go E06 budgets:
  - Exact power-of-two resizing (`512x512`, `256x256`, `512x256`) or ratio crop (`4:5`, `2:1`)
  - Optional seamless edge-wrap blend pass for tileable floor/wall textures
  - Guaranteed RGBA alpha channel when `background == "transparent"`
  - Automatic skip of already-generated files (pass `--force` to regenerate)

Usage:
  python3 tools/gen_openai_art.py --dry-run
  python3 tools/gen_openai_art.py tools/specs/concept_art.json
  python3 tools/gen_openai_art.py --all
  python3 tools/gen_openai_art.py --all --model gpt-image-2.6-flare --quality medium
"""

from __future__ import annotations

import argparse
import base64
import json
import mimetypes
import os
import sys
import time
import urllib.error
import urllib.request
import uuid
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

from PIL import Image, ImageChops

TOOLS_DIR = Path(__file__).resolve().parent
WORKSPACE_DIR = TOOLS_DIR.parent
PROJECT_DIR = WORKSPACE_DIR / "nullsector.kirino"
API_BASE = os.environ.get("OPENAI_BASE_URL", "https://api.openai.com/v1").rstrip("/")

DEFAULT_SPECS = [
    TOOLS_DIR / "specs" / "concept_art.json",
    TOOLS_DIR / "specs" / "environment.json",
    TOOLS_DIR / "specs" / "ui_icons.json",
]


def _parse_ratio(ratio: str) -> Tuple[float, float]:
    w, h = ratio.split(":")
    return float(w), float(h)


def _center_crop_ratio(img: Image.Image, ratio: str) -> Image.Image:
    rw, rh = _parse_ratio(ratio)
    target = rw / rh
    w, h = img.size
    cur = w / max(1, h)
    if abs(cur - target) < 0.01:
        return img
    if cur > target:
        new_w = int(round(h * target))
        left = (w - new_w) // 2
        return img.crop((left, 0, left + new_w, h))
    new_h = int(round(w / target))
    top = (h - new_h) // 2
    return img.crop((0, top, w, top + new_h))


def _make_seamless_tile(img: Image.Image, blend_frac: float = 0.14) -> Image.Image:
    """
    Soft mirrored edge cross-fade on a half-shifted copy so any tiny border seam
    disappears cleanly when tiled in Three.js without smearing center brush strokes.
    """
    rgb = img.convert("RGB")
    w, h = rgb.size
    shifted = ImageChops.offset(rgb, w // 2, h // 2)
    mask = Image.new("L", (w, h), 0)
    px = mask.load()
    bw = max(4, int(w * blend_frac))
    bh = max(4, int(h * blend_frac))
    cx, cy = w // 2, h // 2
    for y in range(h):
        dy = abs(y - cy)
        ay = max(0.0, 1.0 - dy / bh) if dy < bh else 0.0
        for x in range(w):
            dx = abs(x - cx)
            ax = max(0.0, 1.0 - dx / bw) if dx < bw else 0.0
            a = max(ax, ay)
            if a > 0.0:
                px[x, y] = int(round(a * a * (3.0 - 2.0 * a) * 255))
    blended = Image.composite(rgb, shifted, mask)
    return ImageChops.offset(blended, w // 2, h // 2)


def _postprocess_and_save(raw_bytes: bytes, job: Dict[str, Any], out_path: Path) -> Tuple[int, int, str, float]:
    from io import BytesIO

    img = Image.open(BytesIO(raw_bytes))
    want_alpha = job.get("background") == "transparent"
    img = img.convert("RGBA" if want_alpha else "RGB")

    if job.get("crop_ratio"):
        img = _center_crop_ratio(img, job["crop_ratio"])

    target_px = job.get("target_px")
    if target_px and len(target_px) == 2:
        tw, th = int(target_px[0]), int(target_px[1])
        if img.size != (tw, th):
            img = img.resize((tw, th), Image.Resampling.LANCZOS)

    if job.get("seamless") and not want_alpha:
        img = _make_seamless_tile(img, blend_frac=0.06)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, format="PNG", optimize=True)
    kb = out_path.stat().st_size / 1024.0
    return img.width, img.height, img.mode, kb


def _encode_multipart(fields: List[Tuple[str, str]], files: List[Tuple[str, Path]]) -> Tuple[bytes, str]:
    boundary = f"----KirinoBoundary{uuid.uuid4().hex}"
    body = bytearray()
    for name, value in fields:
        body.extend(f"--{boundary}\r\n".encode())
        body.extend(f'Content-Disposition: form-data; name="{name}"\r\n\r\n'.encode())
        body.extend(value.encode("utf-8"))
        body.extend(b"\r\n")
    for field_name, path in files:
        mime = mimetypes.guess_type(path.name)[0] or "image/png"
        data = path.read_bytes()
        body.extend(f"--{boundary}\r\n".encode())
        body.extend(
            f'Content-Disposition: form-data; name="{field_name}"; filename="{path.name}"\r\n'.encode()
        )
        body.extend(f"Content-Type: {mime}\r\n\r\n".encode())
        body.extend(data)
        body.extend(b"\r\n")
    body.extend(f"--{boundary}--\r\n".encode())
    return bytes(body), f"multipart/form-data; boundary={boundary}"


def _extract_image_bytes(payload: Dict[str, Any]) -> bytes:
    items = payload.get("data") or []
    if not items:
        raise RuntimeError(f"Empty OpenAI image response: {payload}")
    first = items[0]
    if first.get("b64_json"):
        return base64.b64decode(first["b64_json"])
    if first.get("url"):
        with urllib.request.urlopen(first["url"], timeout=120) as resp:
            return resp.read()
    raise RuntimeError(f"OpenAI image item missing b64_json/url: {list(first.keys())}")


def call_openai_image(
    api_key: str,
    model: str,
    prompt: str,
    size: str,
    quality: str,
    background: str,
    ref_paths: List[Path],
) -> bytes:
    headers = {"Authorization": f"Bearer {api_key}"}

    if ref_paths:
        url = f"{API_BASE}/images/edits"
        fields = [
            ("model", model),
            ("prompt", prompt),
            ("size", size),
            ("quality", quality),
            ("background", background),
            ("output_format", "png"),
        ]
        files = [("image[]", p) for p in ref_paths]
        body, content_type = _encode_multipart(fields, files)
        headers["Content-Type"] = content_type
    else:
        url = f"{API_BASE}/images/generations"
        payload = {
            "model": model,
            "prompt": prompt,
            "size": size,
            "quality": quality,
            "background": background,
            "output_format": "png",
        }
        body = json.dumps(payload).encode("utf-8")
        headers["Content-Type"] = "application/json"

    req = urllib.request.Request(url, data=body, headers=headers, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=180) as resp:
            raw = resp.read().decode("utf-8")
            return _extract_image_bytes(json.loads(raw))
    except urllib.error.HTTPError as exc:
        err_body = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"OpenAI HTTP {exc.code} on {url} (model={model}): {err_body}") from exc


GEMINI_API_BASE = os.environ.get(
    "GEMINI_BASE_URL", "https://generativelanguage.googleapis.com/v1beta"
).rstrip("/")


def _extract_gemini_image_bytes(payload: Dict[str, Any]) -> bytes:
    candidates = payload.get("candidates") or []
    for cand in candidates:
        parts = (cand.get("content") or {}).get("parts") or []
        for part in parts:
            inline = part.get("inlineData") or part.get("inline_data")
            if inline and inline.get("data"):
                return base64.b64decode(inline["data"])
    raise RuntimeError(f"Gemini Nano Banana response contained no image inlineData: {payload}")


def _size_to_aspect_ratio(size: str, crop_ratio: Optional[str]) -> str:
    if crop_ratio in {"1:1", "3:4", "4:3", "3:2", "2:3", "16:9", "9:16", "4:5", "2:1"}:
        return "3:4" if crop_ratio == "4:5" else ("16:9" if crop_ratio == "2:1" else crop_ratio)
    if size == "1536x1024":
        return "3:2"
    if size == "1024x1536":
        return "2:3"
    return "1:1"


def call_gemini_nano_banana(
    api_key: str,
    model: str,
    prompt: str,
    size: str,
    background: str,
    crop_ratio: Optional[str],
    ref_paths: List[Path],
) -> bytes:
    """
    Calls Google Gemini Native Image Generation API (`gemini-nano-banana-3` or `gemini-nano-banana-2.1`).
    Supports multi-reference style locking via inlineData + transparent background prompting.
    """
    url = f"{GEMINI_API_BASE}/models/{model}:generateContent?key={api_key}"
    parts: List[Dict[str, Any]] = []
    for rp in ref_paths:
        mime = mimetypes.guess_type(rp.name)[0] or "image/png"
        parts.append(
            {
                "inlineData": {
                    "mimeType": mime,
                    "data": base64.b64encode(rp.read_bytes()).decode("ascii"),
                }
            }
        )
    full_prompt = prompt
    if background == "transparent":
        full_prompt += (
            " Output with a clean transparent background (native alpha RGBA) or pure solid #000000 backdrop "
            "with crisp edges and zero border frame."
        )
    parts.append({"text": full_prompt})

    payload: Dict[str, Any] = {
        "contents": [{"role": "user", "parts": parts}],
        "generationConfig": {
            "responseModalities": ["IMAGE"],
            "imageConfig": {
                "aspectRatio": _size_to_aspect_ratio(size, crop_ratio),
            },
        },
    }
    body = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=body,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=180) as resp:
            raw = resp.read().decode("utf-8")
            return _extract_gemini_image_bytes(json.loads(raw))
    except urllib.error.HTTPError as exc:
        err_body = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"Gemini HTTP {exc.code} on {model}: {err_body}") from exc


def run_spec(
    spec_path: Path,
    provider: str,
    api_key: Optional[str],
    model_override: Optional[str],
    quality_override: Optional[str],
    only_ids: Optional[set],
    force: bool,
    dry_run: bool,
) -> Tuple[int, int]:
    spec = json.loads(spec_path.read_text(encoding="utf-8"))
    stage = spec.get("stage", spec_path.stem)
    default_model = (
        model_override
        or ("gemini-nano-banana-3" if provider == "nano-banana-3" else spec.get("default_model", "gpt-image-2.6-sunburst"))
    )
    default_quality = quality_override or spec.get("default_quality", "high")
    jobs = spec.get("jobs", [])

    done = 0
    skipped = 0
    print(
        f"\n=== Stage: {stage} ({len(jobs)} jobs, provider={provider}, model={default_model}, quality={default_quality}) ==="
    )
    for job in jobs:
        jid = job["id"]
        if only_ids and jid not in only_ids:
            continue
        out_path = PROJECT_DIR / job["out"]
        if out_path.is_file() and not force:
            print(f"  [SKIP] {jid} -> {job['out']} (already exists)")
            skipped += 1
            continue

        refs = [PROJECT_DIR / r for r in job.get("refs", [])]
        model = model_override or (
            default_model if provider == "nano-banana-3" else (job.get("model") or default_model)
        )
        quality = quality_override or job.get("quality") or default_quality
        size = job.get("size", "1024x1024")
        background = job.get("background", "opaque")
        endpoint = (
            f"gemini:{model}"
            if provider == "nano-banana-3"
            else ("/images/edits" if refs else "/images/generations")
        )

        if dry_run:
            ref_info = f" refs={[r.name for r in refs]}" if refs else ""
            print(
                f"  [DRY ] {jid:24s} {endpoint:26s} {size:9s} -> {job['target_px']} {background:11s}{ref_info}"
            )
            done += 1
            continue

        missing_refs = [str(r) for r in refs if not r.is_file()]
        if missing_refs:
            raise RuntimeError(
                f"Job `{jid}` requires concept reference(s) not generated yet: {missing_refs}. "
                f"Run concept_art.json first!"
            )

        assert api_key
        t0 = time.time()
        print(f"  [GEN ] {jid} ({endpoint}, {size}, bg={background}) ...", flush=True)
        if provider == "nano-banana-3":
            raw_png = call_gemini_nano_banana(
                api_key=api_key,
                model=model,
                prompt=job["prompt"],
                size=size,
                background=background,
                crop_ratio=job.get("crop_ratio"),
                ref_paths=refs,
            )
        else:
            raw_png = call_openai_image(
                api_key=api_key,
                model=model,
                prompt=job["prompt"],
                size=size,
                quality=quality,
                background=background,
                ref_paths=refs,
            )
        w, h, mode, kb = _postprocess_and_save(raw_png, job, out_path)
        dt = time.time() - t0
        print(f"  [ OK ] {jid} -> {job['out']} ({w}x{h} {mode}, {kb:.1f} KB, {dt:.1f}s)", flush=True)
        done += 1

    return done, skipped


def main() -> None:
    parser = argparse.ArgumentParser(
        description="NULLSECTOR Dual-Engine 2D Asset Generator (Google Nano Banana 3 + OpenAI Images API)"
    )
    parser.add_argument("specs", nargs="*", help="Spec JSON files (default: all 3 stages)")
    parser.add_argument("--all", action="store_true", help="Run concept_art -> environment -> ui_icons")
    parser.add_argument(
        "--provider",
        choices=["auto", "nano-banana-3", "openai"],
        default="auto",
        help="Image backend: nano-banana-3 (GEMINI_API_KEY), openai (OPENAI_API_KEY), or auto",
    )
    parser.add_argument("--only", default="", help="Comma-separated job IDs to generate")
    parser.add_argument(
        "--model",
        default="",
        help="Override model (e.g. gemini-nano-banana-3 / gemini-nano-banana-2.1 / gpt-image-2.6-sunburst)",
    )
    parser.add_argument("--quality", default="", help="Override OpenAI quality (low | medium | high)")
    parser.add_argument("--force", action="store_true", help="Regenerate existing files")
    parser.add_argument("--dry-run", action="store_true", help="Validate specs & print plan without API calls")
    args = parser.parse_args()

    spec_paths = [Path(s).resolve() for s in args.specs] if args.specs else DEFAULT_SPECS
    only_ids = {s.strip() for s in args.only.split(",") if s.strip()} or None

    gemini_key = os.environ.get("GEMINI_API_KEY", "").strip()
    openai_key = os.environ.get("OPENAI_API_KEY", "").strip()

    provider = args.provider
    if provider == "auto":
        provider = "nano-banana-3" if gemini_key else "openai"

    api_key = gemini_key if provider == "nano-banana-3" else openai_key
    if not args.dry_run and not api_key:
        need = "GEMINI_API_KEY" if provider == "nano-banana-3" else "OPENAI_API_KEY"
        print(f"ERROR: {need} is not set in the environment for provider={provider}.", file=sys.stderr)
        sys.exit(2)

    total_done = 0
    total_skipped = 0
    for sp in spec_paths:
        d, sk = run_spec(
            spec_path=sp,
            provider=provider,
            api_key=api_key or None,
            model_override=args.model or None,
            quality_override=args.quality or None,
            only_ids=only_ids,
            force=args.force,
            dry_run=args.dry_run,
        )
        total_done += d
        total_skipped += sk

    print(f"\n[gen_art/{provider}] Complete: {total_done} processed, {total_skipped} skipped.")


if __name__ == "__main__":
    main()
