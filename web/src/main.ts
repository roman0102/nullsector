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
  const elStatusText = document.getElementById("hud-status-text")!;
  const elAlert = document.getElementById("hud-alert")!;
  const elAlertTitle = document.getElementById("hud-alert-title")!;
  const elAlertSub = document.getElementById("hud-alert-sub")!;
  const elRadio = document.getElementById("hud-radio")!;
  const elRadioText = document.getElementById("hud-radio-text")!;
  const sectorButtons = Array.from(document.querySelectorAll<HTMLButtonElement>(".sector-pill[data-floor]"));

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
    onStatus(text) {
      elStatusText.textContent = text;
    },
    onAlert(title, sub, durationSec = 2.6) {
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
      radioTimer = window.setTimeout(() => elRadio.classList.add("hidden"), 6500);
    },
    onFloorChanged(zone: ZoneDef) {
      elFloorCode.textContent = `B${zone.floorIndex}`;
      elZoneName.textContent = zone.name.replace(/^B\d+\s*·\s*/i, "").toUpperCase();
      elObjective.textContent =
        zone.floorIndex === 4
          ? "DEFEAT THE MATRIARCH & EXTRACT"
          : zone.floorIndex === 3
            ? "HOLD UPLINK · DEFEAT BIO-HYDRA MECH"
            : zone.floorIndex === 2
              ? "HOLD UPLINK · DEFEAT SHOGUN KUROGANE"
              : "HOLD THE UPLINK RING TO UNLOCK LIFT";
      sectorButtons.forEach((b) =>
        b.classList.toggle("active", Number(b.dataset.floor) === zone.floorIndex)
      );
    },
    onGameEnd(victory, score, kills, floorIdx) {
      const eyebrow = document.getElementById("end-eyebrow")!;
      const title = document.getElementById("end-title")!;
      const stats = document.getElementById("end-stats")!;
      eyebrow.textContent = victory ? "CORE NEUTRALIZED · SIGNAL CLEAR" : "UNIT-07 OFFLINE";
      title.textContent = victory ? "OPERATION COMPLETE" : "SIGNAL LOST";
      stats.textContent = `Reached Sector B${floorIdx} · ${kills} Hostiles Eliminated · Final Score ${score.toLocaleString()} · Data Cores Banked: ${engine.getDataCores()}`;
      endOverlay.classList.remove("hidden");
    },
  });

  // Expose debug handle for automated QA verification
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
    btnMute.textContent = m ? "SFX OFF" : "SFX ON";
  });
  sectorButtons.forEach((b) =>
    b.addEventListener("click", () => engine.jumpToFloor(Number(b.dataset.floor)))
  );
}

void boot();
