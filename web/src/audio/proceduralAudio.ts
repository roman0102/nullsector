/**
 * NULLSECTOR — Procedural 90s Japanese Cyberpunk OVA Web Audio Synthesizer
 * Zero external audio files required. Includes:
 *  - Weapon SFX (Hornet SMG, Kestrel Burst, Breaker Shotgun, Lance Railgun thunderclap)
 *  - Skill SFX (Arc Chain, Flare Burst, Overdrive Shockwave with 0.45s master ducking)
 *  - Combat/UI SFX (hit tick, explosion, scrap pickup, uplink ping, radio squelch)
 *  - Per-Zone Analog Cyberpunk OVA Sequencer (112..132 BPM driven by Kirino Go zones)
 */

export type WeaponSfxId =
  | "hornet_smg"
  | "kestrel_rifle"
  | "breaker_shotgun"
  | "lance_railgun"
  | "cryo_smg"
  | "nova_launcher";

export type SkillSfxId = "skill_arc" | "skill_flare" | "skill_overdrive";

export class ProceduralAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private duckBus: GainNode | null = null; // Gunfire + BGM routed here for Overdrive ducking
  private priorityBus: GainNode | null = null; // Overdrive + Radio cues bypass ducking
  private noiseBuf: AudioBuffer | null = null;
  private bgmTimer: number | null = null;
  private bgmStep = 0;
  private bgmBpm = 112;
  private bgmRootMidi = 40; // E2
  private muted = false;

  public unlock(): void {
    if (this.ctx) {
      if (this.ctx.state === "suspended") {
        void this.ctx.resume();
      }
      return;
    }
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AudioCtx();

    const comp = this.ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.knee.value = 18;
    comp.ratio.value = 6;
    comp.attack.value = 0.004;
    comp.release.value = 0.14;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0 : 0.72;

    this.duckBus = this.ctx.createGain();
    this.duckBus.gain.value = 1.0;

    this.priorityBus = this.ctx.createGain();
    this.priorityBus.gain.value = 1.0;

    this.duckBus.connect(comp);
    this.priorityBus.connect(comp);
    comp.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    // Pre-bake 1.5s white noise buffer for explosions, gun cracks, and snare/hi-hat
    const len = Math.floor(this.ctx.sampleRate * 1.5);
    this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(mute ? 0 : 0.72, this.ctx.currentTime, 0.02);
    }
  }

  /** Duck gunfire & music for `durationSec` (e.g. 0.45s when Overdrive lands). */
  public triggerDucking(durationSec = 0.45, duckLevel = 0.22): void {
    if (!this.ctx || !this.duckBus) return;
    const now = this.ctx.currentTime;
    const g = this.duckBus.gain;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(duckLevel, now + 0.025);
    g.setValueAtTime(duckLevel, now + Math.max(0.05, durationSec - 0.12));
    g.exponentialRampToValueAtTime(1.0, now + durationSec);
  }

  public playWeapon(weaponId: WeaponSfxId): void {
    this.unlock();
    if (!this.ctx || !this.duckBus || !this.noiseBuf) return;
    const t = this.ctx.currentTime;

    if (weaponId === "hornet_smg") {
      // Tight crisp 90s anime SMG bark
      this._osc("sawtooth", 340, 95, t, 0.065, 0.16, this.duckBus);
      this._noise(t, 0.05, 2200, "bandpass", 0.14, this.duckBus);
    } else if (weaponId === "kestrel_rifle") {
      // Punchy electric burst carbine
      this._osc("square", 520, 120, t, 0.09, 0.18, this.duckBus);
      this._osc("triangle", 1180, 420, t, 0.06, 0.10, this.duckBus);
      this._noise(t, 0.07, 1600, "highpass", 0.16, this.duckBus);
    } else if (weaponId === "breaker_shotgun") {
      // Heavy industrial trench shotgun boom
      this._osc("triangle", 190, 38, t, 0.20, 0.34, this.duckBus);
      this._noise(t, 0.18, 900, "lowpass", 0.30, this.duckBus);
      this._noise(t + 0.015, 0.12, 2600, "bandpass", 0.14, this.duckBus);
    } else if (weaponId === "lance_railgun") {
      // Quick rising electric whine -> sharp thunderclap crack -> metallic ring
      this._osc("sawtooth", 360, 1950, t, 0.085, 0.18, this.priorityBus ?? this.duckBus);
      const fireAt = t + 0.075;
      this._osc("sawtooth", 260, 36, fireAt, 0.34, 0.42, this.priorityBus ?? this.duckBus);
      this._noise(fireAt, 0.26, 1400, "bandpass", 0.38, this.priorityBus ?? this.duckBus);
      // Metallic ring harmonic tail
      this._osc("sine", 1480, 1390, fireAt + 0.02, 0.38, 0.10, this.priorityBus ?? this.duckBus);
      this._osc("sine", 2210, 2080, fireAt + 0.02, 0.30, 0.07, this.priorityBus ?? this.duckBus);
    } else if (weaponId === "cryo_smg") {
      // Sub-zero crystalline frost hiss + crisp icy snap
      this._osc("triangle", 1680, 520, t, 0.07, 0.13, this.duckBus);
      this._osc("sine", 2420, 1440, t, 0.055, 0.08, this.duckBus);
      this._noise(t, 0.06, 4600, "highpass", 0.14, this.duckBus);
    } else if (weaponId === "nova_launcher") {
      // Deep pneumatic plasma mortar thump + crackling ignition tail
      this._osc("triangle", 175, 42, t, 0.24, 0.36, this.duckBus);
      this._osc("sawtooth", 310, 920, t + 0.02, 0.15, 0.14, this.duckBus);
      this._noise(t, 0.22, 1150, "bandpass", 0.28, this.duckBus);
    }
  }

  public playSkill(skillId: SkillSfxId, duckSec = 0.45): void {
    this.unlock();
    if (!this.ctx || !this.priorityBus || !this.duckBus) return;
    const t = this.ctx.currentTime;

    if (skillId === "skill_arc") {
      for (let i = 0; i < 4; i++) {
        const dt = i * 0.045;
        this._osc("sawtooth", 1400 - i * 180, 320, t + dt, 0.08, 0.15, this.priorityBus);
        this._noise(t + dt, 0.06, 4200, "highpass", 0.16, this.priorityBus);
      }
    } else if (skillId === "skill_flare") {
      this._osc("sine", 420, 62, t, 0.35, 0.32, this.priorityBus);
      this._noise(t, 0.32, 1100, "lowpass", 0.32, this.priorityBus);
    } else if (skillId === "skill_overdrive") {
      // Signature Hollowcore QA fix: duck gunfire & BGM so Overdrive hits HUGE
      this.triggerDucking(duckSec, 0.18);
      this._osc("sine", 150, 28, t, 0.55, 0.55, this.priorityBus);
      this._osc("sawtooth", 640, 88, t, 0.42, 0.28, this.priorityBus);
      this._noise(t, 0.45, 750, "lowpass", 0.40, this.priorityBus);
      this._osc("triangle", 880, 1760, t + 0.04, 0.35, 0.16, this.priorityBus);
    }
  }

  public playHit(isCritical = false): void {
    this.unlock();
    if (!this.ctx || !this.duckBus) return;
    const t = this.ctx.currentTime;
    this._osc("triangle", isCritical ? 1240 : 780, isCritical ? 620 : 280, t, 0.045, 0.11, this.duckBus);
  }

  public playExplosion(large = false): void {
    this.unlock();
    if (!this.ctx || !this.duckBus) return;
    const t = this.ctx.currentTime;
    const dur = large ? 0.48 : 0.26;
    this._osc("triangle", large ? 130 : 170, 26, t, dur, large ? 0.38 : 0.24, this.duckBus);
    this._noise(t, dur, large ? 650 : 950, "lowpass", large ? 0.34 : 0.22, this.duckBus);
  }

  public playRadioBeep(): void {
    this.unlock();
    if (!this.ctx || !this.priorityBus) return;
    const t = this.ctx.currentTime;
    this._noise(t, 0.05, 2200, "bandpass", 0.08, this.priorityBus);
    this._osc("square", 1120, 1120, t + 0.03, 0.045, 0.07, this.priorityBus);
    this._osc("square", 1480, 1480, t + 0.09, 0.06, 0.07, this.priorityBus);
  }

  public playDash(): void {
    this.unlock();
    if (!this.ctx || !this.priorityBus) return;
    const t = this.ctx.currentTime;
    this._osc("sine", 540, 1520, t, 0.14, 0.16, this.priorityBus);
    this._osc("triangle", 280, 110, t + 0.03, 0.14, 0.12, this.priorityBus);
    this._noise(t, 0.15, 2200, "highpass", 0.15, this.priorityBus);
  }

  public playFootstep(stepIdx = 0): void {
    if (this.muted || !this.ctx || !this.duckBus || !this.noiseBuf) return;
    const t = this.ctx.currentTime;
    // Soft tactile mini-boot tap on industrial floor (alternating tiny pitch variance)
    const basePitch = stepIdx % 2 === 0 ? 195 : 225;
    this._osc("triangle", basePitch, 82, t, 0.032, 0.042, this.duckBus);
    this._noise(t, 0.024, 1550 + (stepIdx % 2) * 260, "bandpass", 0.032, this.duckBus);
  }

  public playWeaponSwap(): void {
    this.unlock();
    if (!this.ctx || !this.duckBus || !this.noiseBuf) return;
    const t = this.ctx.currentTime;
    this._osc("triangle", 520, 880, t, 0.045, 0.08, this.duckBus);
    this._osc("sine", 1320, 1760, t + 0.035, 0.055, 0.06, this.duckBus);
    this._noise(t, 0.035, 3400, "highpass", 0.06, this.duckBus);
  }

  public playReloadStart(): void {
    this.unlock();
    if (!this.ctx || !this.duckBus || !this.noiseBuf) return;
    const t = this.ctx.currentTime;
    this._osc("triangle", 640, 290, t, 0.06, 0.09, this.duckBus);
    this._noise(t + 0.02, 0.05, 2600, "bandpass", 0.08, this.duckBus);
  }

  public playReloadComplete(): void {
    this.unlock();
    if (!this.ctx || !this.duckBus) return;
    const t = this.ctx.currentTime;
    this._osc("triangle", 620, 1180, t, 0.065, 0.11, this.duckBus);
    this._osc("sine", 1480, 1860, t + 0.045, 0.08, 0.08, this.duckBus);
  }

  public playSniperLock(): void {
    this.unlock();
    if (!this.ctx || !this.priorityBus) return;
    const t = this.ctx.currentTime;
    this._osc("square", 1680, 1680, t, 0.045, 0.08, this.priorityBus);
    this._osc("sine", 2520, 2680, t + 0.08, 0.075, 0.09, this.priorityBus);
  }

  public playImplantInstall(): void {
    this.unlock();
    if (!this.ctx || !this.priorityBus) return;
    const t = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5-E5-G5-C6 cyber-chime
    notes.forEach((f, idx) => {
      this._osc("triangle", f, f * 1.01, t + idx * 0.055, 0.16, 0.14, this.priorityBus!);
    });
    this._noise(t, 0.08, 3400, "highpass", 0.08, this.priorityBus);
  }

  public playBossPhase2(): void {
    this.unlock();
    if (!this.ctx || !this.priorityBus) return;
    this.triggerDucking(0.55, 0.16);
    const t = this.ctx.currentTime;
    this._osc("sawtooth", 140, 32, t, 0.65, 0.48, this.priorityBus);
    this._osc("square", 440, 880, t + 0.05, 0.22, 0.16, this.priorityBus);
    this._osc("square", 440, 880, t + 0.30, 0.24, 0.16, this.priorityBus);
    this._noise(t, 0.55, 900, "lowpass", 0.34, this.priorityBus);
  }

  public playLaserCharge(): void {
    this.unlock();
    if (!this.ctx || !this.priorityBus) return;
    const t = this.ctx.currentTime;
    this._osc("sawtooth", 210, 1480, t, 0.92, 0.18, this.priorityBus);
    this._osc("sine", 420, 2960, t, 0.92, 0.10, this.priorityBus);
  }

  public playLaserSweep(): void {
    this.unlock();
    if (!this.ctx || !this.priorityBus) return;
    this.triggerDucking(0.65, 0.28);
    const t = this.ctx.currentTime;
    this._osc("sawtooth", 180, 115, t, 1.35, 0.28, this.priorityBus);
    this._osc("square", 720, 520, t, 1.35, 0.12, this.priorityBus);
    this._noise(t, 1.35, 1650, "bandpass", 0.24, this.priorityBus);
  }

  public playKillSlowmo(isBoss = false): void {
    this.unlock();
    if (!this.ctx || !this.priorityBus) return;
    this.triggerDucking(isBoss ? 0.75 : 0.30, 0.18);
    const t = this.ctx.currentTime;
    this._osc("sine", isBoss ? 120 : 160, 22, t, isBoss ? 0.72 : 0.32, isBoss ? 0.55 : 0.38, this.priorityBus);
    this._noise(t, isBoss ? 0.60 : 0.22, 620, "lowpass", isBoss ? 0.42 : 0.24, this.priorityBus);
  }

  /** Start restless 1990s Japanese cyberpunk OVA synth bass & electronic drum pulse. */
  public startZoneBgm(floorIndex: number, bpm = 112): void {
    this.unlock();
    this.stopBgm();
    this.bgmBpm = bpm;
    const roots = [40, 38, 43, 36]; // E2, D2, G2, C2
    this.bgmRootMidi = roots[(floorIndex - 1) % roots.length];
    this.bgmStep = 0;

    const stepMs = (60 / this.bgmBpm / 4) * 1000; // 16th-note groove
    const bassPattern = [0, 0, 12, 0, 7, 0, 10, 7, 0, 0, 12, 0, 3, 5, 7, 10];
    this.bgmTimer = window.setInterval(() => {
      if (!this.ctx || !this.duckBus || this.muted) return;
      const t = this.ctx.currentTime;
      const step = this.bgmStep % 16;

      // Rolling analog synth bassline
      const semi = bassPattern[step];
      const freq = 440 * Math.pow(2, (this.bgmRootMidi + semi - 69) / 12);
      this._bassNote(freq, t, stepMs / 1000 * 0.82, step % 4 === 0 ? 0.14 : 0.09);

      // Crisp electronic kick on 0, 4, 8, 12 (+ syncopated 14)
      if (step % 4 === 0 || step === 14) {
        this._osc("sine", 118, 38, t, 0.11, 0.18, this.duckBus);
      }
      // Snare on 4 & 12
      if (step === 4 || step === 12) {
        this._noise(t, 0.085, 2100, "bandpass", 0.10, this.duckBus);
      }
      // Crisp 16th hi-hat pulse
      if (step % 2 === 1) {
        this._noise(t, 0.025, 7200, "highpass", 0.04, this.duckBus);
      }

      this.bgmStep++;
    }, stepMs);
  }

  public stopBgm(): void {
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  private _bassNote(freq: number, start: number, dur: number, vol: number): void {
    if (!this.ctx || !this.duckBus) return;
    const osc = this.ctx.createOscillator();
    const flt = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, start);
    flt.type = "lowpass";
    flt.frequency.setValueAtTime(freq * 4.5, start);
    flt.frequency.exponentialRampToValueAtTime(freq * 1.4, start + dur);
    flt.Q.value = 3.2;
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(vol, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
    osc.connect(flt);
    flt.connect(gain);
    gain.connect(this.duckBus);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  }

  private _osc(
    type: OscillatorType,
    f0: number,
    f1: number,
    start: number,
    dur: number,
    vol: number,
    dest: AudioNode
  ): void {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, f0), start);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), start + dur);
    gain.gain.setValueAtTime(vol, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  }

  private _noise(
    start: number,
    dur: number,
    cutoffHz: number,
    filterType: BiquadFilterType,
    vol: number,
    dest: AudioNode
  ): void {
    if (!this.ctx || !this.noiseBuf) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const flt = this.ctx.createBiquadFilter();
    flt.type = filterType;
    flt.frequency.setValueAtTime(cutoffHz, start);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
    src.connect(flt);
    flt.connect(gain);
    gain.connect(dest);
    src.start(start);
    src.stop(start + dur + 0.02);
  }
}
