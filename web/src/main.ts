import "./style.css";
import { GameAssetLibrary } from "./render/assetLoader";
import { NullsectorEngine } from "./game/engine";
import type { ZoneDef } from "./game/data";

async function boot() {
  const canvas = document.getElementById("game-canvas") as HTMLCanvasElement;
  const minimap = document.getElementById("minimap-canvas") as HTMLCanvasElement;
  const hud = document.getElementById("hud")!;
  const titleOverlay = document.getElementById("title-overlay")!;
  const endOverlay = document.getElementById("end-overlay")!;
  const loadingStatus = document.getElementById("loading-status")!;
  const btnStart = document.getElementById("btn-start") as HTMLButtonElement;
  const btnBoss = document.getElementById("btn-boss") as HTMLButtonElement;
  const btnRetry = document.getElementById("btn-retry") as HTMLButtonElement;
  const btnShop = document.getElementById("btn-shop") as HTMLButtonElement;
  const btnMeta = document.getElementById("btn-meta") as HTMLButtonElement;
  const btnTitleLab = document.getElementById("btn-title-lab") as HTMLButtonElement;
  const btnEndLab = document.getElementById("btn-end-lab") as HTMLButtonElement;
  const btnMute = document.getElementById("btn-mute") as HTMLButtonElement;

  const elFloorCode = document.getElementById("hud-floor-code")!;
  const elZoneName = document.getElementById("hud-zone-name")!;
  const elObjective = document.getElementById("hud-objective")!;
  const elUplinkBar = document.getElementById("hud-uplink-bar")!;
  const elUplinkPct = document.getElementById("hud-uplink-pct")!;
  const elUplinkFill = document.getElementById("hud-uplink-fill") as HTMLElement;
  const elAlert = document.getElementById("hud-alert")!;
  const elAlertTitle = document.getElementById("hud-alert-title")!;
  const elAlertSub = document.getElementById("hud-alert-sub")!;
  const elRadio = document.getElementById("hud-radio")!;
  const elRadioText = document.getElementById("hud-radio-text")!;

  btnStart.disabled = true;
  btnBoss.disabled = true;

  const assets = new GameAssetLibrary();
  await assets.preloadAll((msg) => {
    loadingStatus.textContent = msg;
  });

  btnStart.disabled = false;
  btnBoss.disabled = false;

  let alertTimer = 0;
  let radioTimer = 0;

  const engine = new NullsectorEngine(canvas, minimap, assets, {
    onObjective(text) {
      elObjective.textContent = text;
    },
    onUplinkProgress(pct, visible) {
      elUplinkBar.classList.toggle("hidden", !visible);
      if (visible) {
        elUplinkPct.textContent = `${pct}%`;
        elUplinkFill.style.width = `${pct}%`;
      }
    },
    onAlert(title, sub, durationSec = 2.4) {
      elAlertTitle.textContent = title;
      elAlertSub.textContent = sub;
      elAlert.classList.remove("hidden");
      window.clearTimeout(alertTimer);
      alertTimer = window.setTimeout(() => elAlert.classList.add("hidden"), durationSec * 1000);
    },
    onRadio(text) {
      elRadioText.textContent = text;
      elRadio.classList.remove("hidden");
      window.clearTimeout(radioTimer);
      radioTimer = window.setTimeout(() => elRadio.classList.add("hidden"), 5500);
    },
    onFloorChanged(zone: ZoneDef) {
      elFloorCode.textContent = `B${zone.floorIndex}`;
      elZoneName.textContent = zone.name.replace(/^B\d+\s*·\s*/i, "");
      elObjective.textContent =
        zone.floorIndex === 4
          ? "击败主脑「母体」并撤离"
          : zone.floorIndex === 3
            ? "占领中继并击败「赤炼」"
            : zone.floorIndex === 2
              ? "占领中继并击败「黑钢」"
              : "占领中继终端以开启电梯";
    },
    onGameEnd(victory, score, kills, floorIdx) {
      const eyebrow = document.getElementById("end-eyebrow")!;
      const title = document.getElementById("end-title")!;
      const stats = document.getElementById("end-stats")!;
      eyebrow.textContent = victory ? "扇区净化完成" : "机体失联";
      title.textContent = victory ? "行动成功" : "行动中止";
      stats.textContent = `抵达 B${floorIdx} 层 · 击破 ${kills} 个目标 · 得分 ${score.toLocaleString()} · 当前数据核心 ${engine.getDataCores()}`;
      endOverlay.classList.remove("hidden");
    },
  });

  // 调试/质检句柄
  (window as unknown as { __NULLSECTOR__: NullsectorEngine }).__NULLSECTOR__ = engine;

  const launch = (floorNum: number) => {
    engine.closeMetaLab();
    titleOverlay.classList.add("hidden");
    endOverlay.classList.add("hidden");
    hud.classList.remove("hidden");
    engine.startRun(floorNum);
  };

  btnStart.addEventListener("click", () => launch(1));
  btnBoss.addEventListener("click", () => launch(4));
  btnRetry.addEventListener("click", () => launch(1));
  btnShop.addEventListener("click", () => engine.toggleImplantShop());
  btnMeta.addEventListener("click", () => engine.toggleMetaLab());
  btnTitleLab.addEventListener("click", () => engine.openMetaLab());
  btnEndLab.addEventListener("click", () => engine.openMetaLab());
  btnMute.addEventListener("click", () => {
    const m = engine.toggleMute();
    btnMute.textContent = m ? "音效 关" : "音效 开";
  });
}

void boot();
