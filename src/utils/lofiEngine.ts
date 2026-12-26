// Built-in Web Audio API Lo-Fi Vinyl Synth Engine
// Produces warm Rhodes-style chord progressions, sub bass, soft swung drums, and vinyl dust crackle.
// Zero copyrighted assets — works offline and serves both as the LO-FI mode and graceful preview fallback.

import type { MusicTrack } from '../data/music';

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export class LofiVinylEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private crackleNode: AudioBufferSourceNode | null = null;
  private crackleGain: GainNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private playing = false;
  private track: MusicTrack | null = null;
  private volume = 0.8;
  private startedAt = 0;
  private elapsedOffset = 0;
  private crackleOn = true;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume * 0.42;

      const warmFilter = this.ctx.createBiquadFilter();
      warmFilter.type = 'lowpass';
      warmFilter.frequency.value = 2100;
      warmFilter.Q.value = 0.7;

      this.masterGain.connect(warmFilter);
      warmFilter.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setVolume(v: number): void {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.42, this.ctx.currentTime, 0.04);
    }
  }

  public setCrackle(enabled: boolean): void {
    this.crackleOn = enabled;
    if (this.crackleGain && this.ctx) {
      this.crackleGain.gain.setTargetAtTime(enabled && this.playing ? 0.065 : 0, this.ctx.currentTime, 0.1);
    }
  }

  private startCrackle(ctx: AudioContext): void {
    this.stopCrackle();
    if (!this.masterGain) return;
    const length = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      // Soft pink-ish hiss + sparse vinyl dust pops
      const hiss = (Math.random() * 2 - 1) * 0.03;
      const pop = Math.random() > 0.9992 ? (Math.random() * 2 - 1) * 0.55 : 0;
      data[i] = hiss + pop;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2600;
    filter.Q.value = 0.6;

    const gain = ctx.createGain();
    gain.gain.value = this.crackleOn ? 0.065 : 0;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start();
    this.crackleNode = src;
    this.crackleGain = gain;
  }

  private stopCrackle(): void {
    if (this.crackleNode) {
      try {
        this.crackleNode.stop();
        this.crackleNode.disconnect();
      } catch {
        // ignore
      }
      this.crackleNode = null;
    }
    this.crackleGain = null;
  }

  private triggerChord(ctx: AudioContext, notes: number[], durSec: number): void {
    if (!this.masterGain) return;
    const now = ctx.currentTime;
    // Sub bass
    const bassOsc = ctx.createOscillator();
    const bassGain = ctx.createGain();
    bassOsc.type = 'sine';
    bassOsc.frequency.setValueAtTime(midiToFreq(notes[0] - 12), now);
    bassGain.gain.setValueAtTime(0.0001, now);
    bassGain.gain.linearRampToValueAtTime(0.24, now + 0.06);
    bassGain.gain.exponentialRampToValueAtTime(0.0001, now + durSec * 0.95);
    bassOsc.connect(bassGain);
    bassGain.connect(this.masterGain);
    bassOsc.start(now);
    bassOsc.stop(now + durSec);

    // Warm detuned Rhodes pad voices
    notes.forEach((midi, idx) => {
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      const freq = midiToFreq(midi);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 1.0035, now); // subtle analog chorus wobble

      const delay = idx * 0.025; // slight harp strum
      gain.gain.setValueAtTime(0.0001, now + delay);
      gain.gain.linearRampToValueAtTime(0.095, now + delay + 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durSec * 0.96);

      osc.connect(gain);
      osc2.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + delay);
      osc2.start(now + delay);
      osc.stop(now + durSec);
      osc2.stop(now + durSec);
    });
  }

  private triggerKick(ctx: AudioContext): void {
    if (!this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  private triggerSnare(ctx: AudioContext): void {
    if (!this.masterGain) return;
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.09);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 950;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
  }

  private triggerHat(ctx: AudioContext, accent: boolean): void {
    if (!this.masterGain) return;
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.032);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.2));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 5200;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(accent ? 0.032 : 0.018, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
  }

  public play(track: MusicTrack, resetClock = false): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.stop();
    this.track = track;
    this.playing = true;
    if (resetClock) {
      this.step = 0;
      this.elapsedOffset = 0;
    }
    this.startedAt = performance.now();
    this.startCrackle(ctx);

    // Slow down slightly for cozy lo-fi feel
    const lofiBpm = Math.max(66, Math.min(92, track.bpm * 0.85));
    const eighthMs = (60 / lofiBpm / 2) * 1000;
    const barSec = (60 / lofiBpm) * 4;

    const tick = () => {
      if (!this.playing || !this.ctx || !this.track) return;
      const bar = Math.floor(this.step / 8) % this.track.chords.length;
      const beat8 = this.step % 8;

      if (beat8 === 0) {
        this.triggerChord(this.ctx, this.track.chords[bar], barSec);
      }
      if (beat8 === 0 || beat8 === 5) {
        this.triggerKick(this.ctx);
      }
      if (beat8 === 2 || beat8 === 6) {
        this.triggerSnare(this.ctx);
      }
      if (beat8 % 2 === 1) {
        this.triggerHat(this.ctx, beat8 === 3 || beat8 === 7);
      } else {
        this.triggerHat(this.ctx, false);
      }
      this.step += 1;
    };

    tick();
    this.timerId = window.setInterval(tick, eighthMs);
  }

  public pause(): void {
    if (!this.playing) return;
    this.elapsedOffset += (performance.now() - this.startedAt) / 1000;
    this.stop();
  }

  public stop(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.stopCrackle();
  }

  public getElapsedSec(): number {
    const raw = this.playing
      ? this.elapsedOffset + (performance.now() - this.startedAt) / 1000
      : this.elapsedOffset;
    return raw % 120;
  }

  public seek(sec: number): void {
    this.elapsedOffset = Math.max(0, sec);
    this.startedAt = performance.now();
  }
}

export const lofiEngine = new LofiVinylEngine();
