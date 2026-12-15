export type AudioCue = {
  id: string;
  atMs: number;
  trigger: () => void;
};

const TRACK_DURATION_S = 42.0;

class SoundEngine {
  private audio: HTMLAudioElement | null = null;
  private audioFailed = false;
  private fadeRafId: number | null = null;
  private warmed = false;

  // Lightweight fallback Web Audio synth (only fires if <audio> asset fails to load)
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryBus: GainNode | null = null;
  private wetBus: GainNode | null = null;
  private bedGain: GainNode | null = null;
  private bedFilter: BiquadFilterNode | null = null;
  private bedStarted = false;

  private enabled = false;
  private paused = false;

  isEnabled(): boolean {
    return this.enabled && !this.paused;
  }

  usesProceduralFallback(): boolean {
    return this.audioFailed || !this.audio;
  }

  private ensureAudioElement(): HTMLAudioElement | null {
    if (typeof window === "undefined" || typeof Audio === "undefined") return null;
    if (this.audio) return this.audio;

    const audio = document.createElement("audio");
    audio.preload = "none";
    audio.loop = true;
    audio.crossOrigin = "anonymous";
    audio.setAttribute("playsinline", "");
    audio.muted = true;
    audio.volume = 0;

    const webmSource = document.createElement("source");
    webmSource.src = "/assets/vsl-score.webm";
    webmSource.type = "audio/webm; codecs=opus";

    const m4aSource = document.createElement("source");
    m4aSource.src = "/assets/vsl-score.m4a";
    m4aSource.type = "audio/mp4";

    audio.appendChild(webmSource);
    audio.appendChild(m4aSource);

    audio.addEventListener("error", () => {
      if (audio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
        this.audioFailed = true;
      }
    });

    this.audio = audio;
    return audio;
  }

  /** Warm up metadata & audio buffer shortly before #film enters viewport or user hovers Unmute. */
  warm(): void {
    if (this.warmed || this.audioFailed) return;
    const audio = this.ensureAudioElement();
    if (!audio) return;
    this.warmed = true;
    audio.preload = "auto";
    audio.load();
  }

  private cancelVolumeFade(): void {
    if (this.fadeRafId !== null) {
      cancelAnimationFrame(this.fadeRafId);
      this.fadeRafId = null;
    }
  }

  private fadeAudioVolume(target: number, durationMs: number, onDone?: () => void): void {
    const audio = this.audio;
    if (!audio) {
      onDone?.();
      return;
    }
    this.cancelVolumeFade();
    const startVol = audio.volume;
    const startTs = performance.now();

    const step = (now: number) => {
      const p = durationMs > 0 ? Math.min(1, (now - startTs) / durationMs) : 1;
      const eased = 1 - Math.pow(1 - p, 2);
      try {
        audio.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * eased));
      } catch {
        // iOS Safari treats HTMLAudioElement.volume as read-only (1.0)
      }
      if (p < 1) {
        this.fadeRafId = requestAnimationFrame(step);
      } else {
        this.fadeRafId = null;
        onDone?.();
      }
    };

    this.fadeRafId = requestAnimationFrame(step);
  }

  private syncMasterGain(): void {
    const active = this.enabled && !this.paused;

    if (this.audio && !this.audioFailed) {
      if (active) {
        this.audio.muted = false;
        if (this.audio.paused) {
          void this.audio.play().catch(() => {});
        }
        this.fadeAudioVolume(0.92, 200);
      } else {
        this.fadeAudioVolume(0, 100, () => {
          if ((!this.enabled || this.paused) && this.audio && !this.audio.paused) {
            this.audio.pause();
          }
        });
      }
    }

    if (this.ctx && this.masterGain) {
      const useFallbackGain = active && this.audioFailed;
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(
        useFallbackGain ? 0.78 : 0,
        now,
        useFallbackGain ? 0.12 : 0.05,
      );
      if (this.bedGain) {
        this.bedGain.gain.setTargetAtTime(
          useFallbackGain ? 0.055 : 0,
          now,
          useFallbackGain ? 0.4 : 0.08,
        );
      }
      if (this.bedFilter) {
        this.bedFilter.frequency.setTargetAtTime(useFallbackGain ? 320 : 120, now, 0.35);
      }
      if (!active && this.ctx.state === "running") {
        window.setTimeout(() => {
          if ((!this.enabled || this.paused) && this.ctx?.state === "running") {
            void this.ctx.suspend().catch(() => {});
          }
        }, 160);
      }
    }
  }

  async unlock(atMs = 0): Promise<void> {
    this.enabled = true;
    this.paused = false;

    const audio = this.ensureAudioElement();
    if (audio && !this.audioFailed) {
      try {
        if (!this.warmed) {
          this.warmed = true;
          audio.preload = "auto";
        }
        const targetSec = Math.max(0, Math.min(TRACK_DURATION_S - 0.05, atMs / 1000));
        if (audio.readyState >= 1) {
          audio.currentTime = targetSec;
        } else {
          const seekOnLoaded = () => {
            try {
              audio.currentTime = targetSec;
            } catch {
              // Ignore seek before metadata settles
            }
          };
          audio.addEventListener("loadedmetadata", seekOnLoaded, { once: true });
        }
        audio.muted = false;
        try {
          audio.volume = 0.04;
        } catch {
          // iOS read-only volume
        }
        await audio.play();
        this.fadeAudioVolume(0.92, 220);
        return;
      } catch {
        this.audioFailed = true;
      }
    }

    this.ensureFallbackGraph();
    if (this.ctx) {
      if (this.ctx.state === "suspended") {
        await this.ctx.resume();
      }
      this.startFallbackBed();
      this.syncMasterGain();
    }
  }

  seekTo(atMs: number): void {
    const audio = this.audio;
    if (!audio || this.audioFailed) return;
    const targetSec = Math.max(0, Math.min(TRACK_DURATION_S - 0.05, atMs / 1000));
    if (audio.readyState >= 1) {
      try {
        audio.currentTime = targetSec;
      } catch {
        // Ignore invalid range during initial load
      }
    }
  }

  getClockTimeMs(): number | null {
    const audio = this.audio;
    if (!audio || this.audioFailed || !this.isEnabled()) return null;
    if (audio.readyState < 2 || audio.paused || audio.seeking) return null;
    return (audio.currentTime % TRACK_DURATION_S) * 1000;
  }

  setPaused(paused: boolean): void {
    if (this.paused === paused) return;
    this.paused = paused;
    if (!paused && this.enabled && this.ctx?.state === "suspended") {
      void this.ctx.resume().catch(() => {});
    }
    this.syncMasterGain();
  }

  mute(): void {
    this.enabled = false;
    this.syncMasterGain();
  }

  dispose(): void {
    this.cancelVolumeFade();
    this.enabled = false;
    this.paused = true;
    if (this.audio) {
      this.audio.pause();
      this.audio.removeAttribute("src");
      this.audio.replaceChildren();
      this.audio.load();
      this.audio = null;
    }
    if (this.ctx && this.ctx.state !== "closed") {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.bedStarted = false;
  }

  /* ---------------- Procedural Fallback Web Audio Graph ---------------- */
  private buildTapeCurve(): Float32Array<ArrayBuffer> {
    const samples = 1024;
    const buffer = new ArrayBuffer(samples * 4);
    const curve = new Float32Array(buffer);
    for (let i = 0; i < samples; i += 1) {
      const x = (i * 2) / samples - 1;
      curve[i] = Math.tanh(1.35 * x);
    }
    return curve;
  }

  private buildCinemaImpulse(ctx: AudioContext): AudioBuffer {
    const duration = 2.6;
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const buffer = ctx.createBuffer(2, length, rate);

    for (let ch = 0; ch < 2; ch += 1) {
      const data = buffer.getChannelData(ch);
      let lp1 = 0;
      let lp2 = 0;
      for (let i = 0; i < length; i += 1) {
        const t = i / length;
        const bloom = i < rate * 0.03 ? i / (rate * 0.03) : 1;
        const env = Math.pow(1 - t, 3.0) * bloom;
        const white = Math.random() * 2 - 1;
        const cutoff = 0.24 - 0.16 * t;
        lp1 += cutoff * (white - lp1);
        lp2 += cutoff * 0.85 * (lp1 - lp2);
        data[i] = lp2 * env * 0.55;
      }
    }
    return buffer;
  }

  private ensureFallbackGraph(): void {
    if (this.ctx || typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const shaper = ctx.createWaveShaper();
    shaper.curve = this.buildTapeCurve();
    shaper.oversample = "2x";

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -16;
    compressor.knee.value = 20;
    compressor.ratio.value = 2.5;
    compressor.attack.value = 0.015;
    compressor.release.value = 0.28;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0;

    const dryBus = ctx.createGain();
    dryBus.gain.value = 0.82;

    const wetBus = ctx.createGain();
    wetBus.gain.value = 0.44;

    const convolver = ctx.createConvolver();
    convolver.buffer = this.buildCinemaImpulse(ctx);

    dryBus.connect(shaper);
    wetBus.connect(convolver);
    convolver.connect(shaper);
    shaper.connect(compressor);
    compressor.connect(masterGain);
    masterGain.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.dryBus = dryBus;
    this.wetBus = wetBus;
  }

  private startFallbackBed(): void {
    if (this.bedStarted || !this.ctx || !this.dryBus || !this.wetBus) return;
    const ctx = this.ctx;

    const bedFilter = ctx.createBiquadFilter();
    bedFilter.type = "lowpass";
    bedFilter.frequency.value = 320;
    bedFilter.Q.value = 0.55;

    const bedGain = ctx.createGain();
    bedGain.gain.value = 0.055;

    const tones: Array<[number, number, number, number]> = [
      [73.42, -5, -0.25, 0.48],
      [73.42, 5, 0.25, 0.48],
      [146.83, -4, -0.2, 0.3],
      [220.0, 4, 0.2, 0.22],
      [293.66, 0, 0, 0.14],
    ];

    tones.forEach(([freq, detune, pan, gainVal]) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const panner = ctx.createStereoPanner();
      osc.type = "triangle";
      osc.frequency.value = freq;
      osc.detune.value = detune;
      g.gain.value = gainVal;
      panner.pan.value = pan;
      osc.connect(g);
      g.connect(panner);
      panner.connect(bedFilter);
      osc.start();
    });

    bedFilter.connect(bedGain);
    bedGain.connect(this.dryBus);
    bedGain.connect(this.wetBus);

    this.bedGain = bedGain;
    this.bedFilter = bedFilter;
    this.bedStarted = true;
  }

  playSubBloom(intensity = 0.65): void {
    if (!this.isEnabled() || !this.audioFailed || !this.ctx || !this.dryBus || !this.wetBus) {
      return;
    }
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(73.42, now);
    sub.frequency.exponentialRampToValueAtTime(36.71, now + 0.95);

    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.linearRampToValueAtTime(0.28 * intensity, now + 0.065);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);

    sub.connect(subGain);
    subGain.connect(this.dryBus);
    subGain.connect(this.wetBus);
    sub.start(now);
    sub.stop(now + 1.6);
  }

  playFeltChord(notesHz: number[], duration = 2.8, staggerSec = 0.035, volume = 0.095): void {
    if (!this.isEnabled() || !this.audioFailed || !this.ctx || !this.dryBus || !this.wetBus) {
      return;
    }
    const ctx = this.ctx;
    const now = ctx.currentTime;

    notesHz.forEach((freq, idx) => {
      const start = now + idx * staggerSec;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(Math.min(1800, freq * 4.2), start);
      filter.frequency.exponentialRampToValueAtTime(Math.max(240, freq * 1.45), start + duration);
      filter.Q.value = 0.5;

      const panner = ctx.createStereoPanner();
      const spread = notesHz.length > 1 ? (idx / (notesHz.length - 1)) * 0.52 - 0.26 : 0;
      panner.pan.setValueAtTime(spread, start);

      const env = ctx.createGain();
      const voiceGain = volume / Math.sqrt(notesHz.length);
      env.gain.setValueAtTime(0.0001, start);
      env.gain.linearRampToValueAtTime(voiceGain, start + 0.018);
      env.gain.exponentialRampToValueAtTime(voiceGain * 0.42, start + 0.35);
      env.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      const partials: Array<[number, number, number]> = [
        [1, -3.5, 0.52],
        [1, 3.5, 0.52],
        [2, 0, 0.16],
        [3, 2, 0.05],
      ];

      partials.forEach(([mult, detune, level]) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq * mult, start);
        osc.detune.setValueAtTime(detune, start);
        g.gain.value = level;
        osc.connect(g);
        g.connect(filter);
        osc.start(start);
        osc.stop(start + duration + 0.08);
      });

      filter.connect(env);
      env.connect(panner);
      panner.connect(this.dryBus!);
      panner.connect(this.wetBus!);
    });
  }

  playTactilePulse(freqHz = 293.66, pan = 0, volume = 0.11): void {
    if (!this.isEnabled() || !this.audioFailed || !this.ctx || !this.dryBus || !this.wetBus) {
      return;
    }
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const panner = ctx.createStereoPanner();
    panner.pan.setValueAtTime(pan, now);
    panner.connect(this.dryBus);
    panner.connect(this.wetBus);

    const osc = ctx.createOscillator();
    const tGain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freqHz, now);
    tGain.gain.setValueAtTime(0.0001, now);
    tGain.gain.linearRampToValueAtTime(volume * 0.65, now + 0.006);
    tGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(tGain);
    tGain.connect(panner);
    osc.start(now);
    osc.stop(now + 0.2);
  }
}

export const soundEngine = new SoundEngine();

export const AUDIO_CUES: AudioCue[] = [
  {
    id: "s1-open",
    atMs: 120,
    trigger: () => {
      soundEngine.playSubBloom(0.65);
      soundEngine.playFeltChord([146.83, 220.0, 329.63, 369.99], 3.2, 0.05, 0.095);
    },
  },
  {
    id: "s1-answer",
    atMs: 1280,
    trigger: () => soundEngine.playFeltChord([185.0, 293.66, 440.0], 2.7, 0.045, 0.08),
  },
  { id: "s2-col1", atMs: 6420, trigger: () => soundEngine.playTactilePulse(246.94, -0.35, 0.11) },
  { id: "s2-col2", atMs: 7520, trigger: () => soundEngine.playTactilePulse(293.66, 0, 0.11) },
  { id: "s2-col3", atMs: 8620, trigger: () => soundEngine.playTactilePulse(349.23, 0.35, 0.12) },
  {
    id: "s3-core",
    atMs: 13160,
    trigger: () => {
      soundEngine.playSubBloom(0.75);
      soundEngine.playFeltChord([98.0, 196.0, 293.66, 369.99, 440.0], 3.4, 0.04, 0.105);
    },
  },
  {
    id: "s3-out",
    atMs: 15100,
    trigger: () => soundEngine.playFeltChord([220.0, 329.63, 440.0, 587.33], 2.5, 0.04, 0.075),
  },
  { id: "s4-sheet", atMs: 20100, trigger: () => soundEngine.playTactilePulse(220.0, 0, 0.1) },
  { id: "s4-row1", atMs: 20850, trigger: () => soundEngine.playTactilePulse(440.0, -0.18, 0.095) },
  { id: "s4-row2", atMs: 22100, trigger: () => soundEngine.playTactilePulse(349.23, 0.18, 0.1) },
  { id: "s4-row3", atMs: 23300, trigger: () => soundEngine.playTactilePulse(329.63, -0.12, 0.105) },
  {
    id: "s4-lock",
    atMs: 24600,
    trigger: () => {
      soundEngine.playTactilePulse(146.83, 0, 0.13);
      soundEngine.playSubBloom(0.7);
      soundEngine.playFeltChord([123.47, 185.0, 220.0, 277.18], 3.1, 0.04, 0.105);
    },
  },
  {
    id: "s5-stat1",
    atMs: 28100,
    trigger: () => {
      soundEngine.playSubBloom(0.7);
      soundEngine.playFeltChord([146.83, 220.0, 369.99, 440.0], 2.9, 0.035, 0.1);
    },
  },
  {
    id: "s5-stat2",
    atMs: 31580,
    trigger: () => soundEngine.playFeltChord([196.0, 293.66, 440.0, 554.37], 2.8, 0.04, 0.095),
  },
  {
    id: "s6-enclave",
    atMs: 35100,
    trigger: () => {
      soundEngine.playSubBloom(0.5);
      soundEngine.playFeltChord([110.0, 220.0, 329.63, 440.0], 2.6, 0.045, 0.085);
    },
  },
  {
    id: "s7-sign",
    atMs: 38140,
    trigger: () => soundEngine.playFeltChord([146.83, 220.0, 293.66, 440.0], 3.4, 0.055, 0.09),
  },
];
