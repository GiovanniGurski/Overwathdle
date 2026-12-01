import { MatchStatus } from '../types';

const MUTE_STORAGE_KEY = 'overwatchdle:v1:muted';

/**
 * Cozy "Chalé na Neve" acoustic audio engine.
 * Warm, deep, low-pass filtered felt-piano and wooden tones (110 Hz – 392 Hz)
 * standardized across all 5 game modes, with zero shrill highs or robotic sweeps.
 */
class ChaletAcousticAudioEngine {
  private ctx: AudioContext | null = null;
  private woodNoiseBuffer: AudioBuffer | null = null;
  private muted: boolean = false;

  constructor() {
    try {
      this.muted = localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
    } catch {
      this.muted = false;
    }
  }

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private getWoodNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.woodNoiseBuffer && this.woodNoiseBuffer.sampleRate === ctx.sampleRate) {
      return this.woodNoiseBuffer;
    }
    const length = Math.floor(ctx.sampleRate * 0.06);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, 2.8);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    this.woodNoiseBuffer = buffer;
    return buffer;
  }

  /**
   * Warm, muffled low-register felt-piano / wooden resonance note.
   * Heavily low-pass filtered for a cozy snow-dampened cabin feel.
   */
  private playCozyNote(
    ctx: AudioContext,
    opts: {
      freq: number;
      startTime: number;
      duration: number;
      volume: number;
      cutoff?: number;
    }
  ): void {
    const { freq, startTime, duration, volume, cutoff = 680 } = opts;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, startTime);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(220, cutoff * 0.45),
      startTime + duration
    );
    filter.Q.value = 0.55;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    // Soft 12ms felt-hammer attack
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    filter.connect(gain);
    gain.connect(ctx.destination);

    // Warm low fundamental
    const fund = ctx.createOscillator();
    fund.type = 'sine';
    fund.frequency.setValueAtTime(freq, startTime);
    fund.connect(filter);
    fund.start(startTime);
    fund.stop(startTime + duration + 0.03);

    // Gentle sub-warmth harmonic (very subtle 2x octave, quick decay)
    const body = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    body.type = 'triangle';
    body.frequency.setValueAtTime(freq * 2, startTime);
    bodyGain.gain.setValueAtTime(0.07, startTime);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.4);
    body.connect(bodyGain);
    bodyGain.connect(filter);
    body.start(startTime);
    body.stop(startTime + duration * 0.45 + 0.02);
  }

  /**
   * Deep, soft wooden knock transient (like tapping warm pine wood).
   */
  private playWoodTap(
    ctx: AudioContext,
    startTime: number,
    centerFreq: number,
    volume: number,
    duration: number = 0.028
  ): void {
    const src = ctx.createBufferSource();
    src.buffer = this.getWoodNoiseBuffer(ctx);

    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.setValueAtTime(centerFreq, startTime);
    band.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    src.connect(band);
    band.connect(gain);
    gain.connect(ctx.destination);

    src.start(startTime);
    src.stop(startTime + duration + 0.01);
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    try {
      localStorage.setItem(MUTE_STORAGE_KEY, String(this.muted));
    } catch {
      // Ignore storage quota issues
    }
    if (!this.muted) {
      this.playSelect();
    }
    return this.muted;
  }

  public playHover(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    // Barely-there muffled wood brush
    this.playWoodTap(ctx, ctx.currentTime, 380, 0.012, 0.018);
  }

  public playSelect(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Standardized warm low wooden click + soft felt note
    this.playWoodTap(ctx, now, 420, 0.024, 0.024);
    this.playCozyNote(ctx, {
      freq: 220.0, // A3
      startTime: now,
      duration: 0.11,
      volume: 0.048,
      cutoff: 560,
    });
  }

  public playCardReveal(_status: MatchStatus, delaySeconds: number = 0): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const start = ctx.currentTime + delaySeconds;
    this.playWoodTap(ctx, start, 360, 0.02, 0.022);
    this.playCozyNote(ctx, {
      freq: 196.0, // G3
      startTime: start,
      duration: 0.12,
      volume: 0.045,
      cutoff: 520,
    });
  }

  public playMiss(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Standardized across all 5 modes: deep, soft muted wood knock (no harsh buzz)
    this.playWoodTap(ctx, now, 310, 0.028, 0.03);
    this.playCozyNote(ctx, {
      freq: 164.81, // E3
      startTime: now,
      duration: 0.13,
      volume: 0.055,
      cutoff: 440,
    });
    this.playCozyNote(ctx, {
      freq: 130.81, // C3
      startTime: now + 0.075,
      duration: 0.18,
      volume: 0.052,
      cutoff: 380,
    });
  }

  public playHintUnlock(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Standardized warm low felt-piano interval: G3 -> B3
    this.playCozyNote(ctx, {
      freq: 196.0, // G3
      startTime: now,
      duration: 0.28,
      volume: 0.052,
      cutoff: 660,
    });
    this.playCozyNote(ctx, {
      freq: 246.94, // B3
      startTime: now + 0.11,
      duration: 0.34,
      volume: 0.055,
      cutoff: 720,
    });
  }

  public playVictory(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Standardized across all 5 modes: deep, cozy chalet felt-piano chord (D3 -> F#3 -> A3 -> D4)
    const chord = [
      { freq: 146.83, delay: 0, duration: 0.45, vol: 0.06, cutoff: 580 }, // D3
      { freq: 185.0, delay: 0.1, duration: 0.48, vol: 0.058, cutoff: 640 }, // F#3
      { freq: 220.0, delay: 0.2, duration: 0.52, vol: 0.058, cutoff: 700 }, // A3
      { freq: 293.66, delay: 0.31, duration: 0.72, vol: 0.062, cutoff: 780 }, // D4
    ];

    chord.forEach(({ freq, delay, duration, vol, cutoff }) => {
      this.playCozyNote(ctx, {
        freq,
        startTime: now + delay,
        duration,
        volume: vol,
        cutoff,
      });
    });
  }
}

export const soundEngine = new ChaletAcousticAudioEngine();
