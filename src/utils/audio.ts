/**
 * Gentle synthesized music-box melody & soft button chime via Web Audio API.
 * Requires no external audio files so playback works reliably offline.
 */

class GentleMusicBox {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private stepIndex = 0;

  // Sweet romantic music-box progression (frequencies in Hz)
  private readonly melody: Array<{ freq: number; dur: number; bass?: number }> = [
    // Phrase 1 (C major warm)
    { freq: 523.25, dur: 0.45, bass: 261.63 }, // C5
    { freq: 659.25, dur: 0.45 }, // E5
    { freq: 783.99, dur: 0.45 }, // G5
    { freq: 659.25, dur: 0.45 }, // E5
    { freq: 587.33, dur: 0.45, bass: 220.0 }, // D5 (Am)
    { freq: 659.25, dur: 0.45 }, // E5
    { freq: 523.25, dur: 0.9 }, // C5
    // Phrase 2 (F major -> G major)
    { freq: 698.46, dur: 0.45, bass: 174.61 }, // F5
    { freq: 659.25, dur: 0.45 }, // E5
    { freq: 587.33, dur: 0.45 }, // D5
    { freq: 523.25, dur: 0.45 }, // C5
    { freq: 587.33, dur: 0.9, bass: 196.0 }, // D5 (G)
    { freq: 493.88, dur: 0.45 }, // B4
    { freq: 587.33, dur: 0.45 }, // D5
    // Phrase 3 (lift)
    { freq: 659.25, dur: 0.45, bass: 261.63 }, // E5
    { freq: 783.99, dur: 0.45 }, // G5
    { freq: 880.0, dur: 0.45 }, // A5
    { freq: 783.99, dur: 0.45 }, // G5
    { freq: 659.25, dur: 0.45, bass: 220.0 }, // E5
    { freq: 587.33, dur: 0.45 }, // D5
    { freq: 523.25, dur: 0.9 }, // C5
    // Phrase 4 (gentle resolve)
    { freq: 587.33, dur: 0.45, bass: 174.61 }, // D5
    { freq: 659.25, dur: 0.45 }, // E5
    { freq: 587.33, dur: 0.45, bass: 196.0 }, // D5
    { freq: 493.88, dur: 0.45 }, // B4
    { freq: 523.25, dur: 1.1, bass: 261.63 }, // C5
    { freq: 0, dur: 0.5 }, // Soft pause
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playBell(freq: number, duration: number, volume = 0.045) {
    const ctx = this.ctx;
    if (!ctx || freq <= 0) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 1.9);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration * 2);
    overtone.stop(now + duration * 2);
  }

  private scheduleNext() {
    if (!this.isPlaying) return;
    const note = this.melody[this.stepIndex % this.melody.length];
    this.stepIndex += 1;

    if (note.freq > 0) {
      this.playBell(note.freq, note.dur, 0.04);
    }
    if (note.bass) {
      this.playBell(note.bass, note.dur * 2.2, 0.024);
    }

    this.timerId = window.setTimeout(() => this.scheduleNext(), note.dur * 1000);
  }

  public start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (this.isPlaying) return true;
    this.isPlaying = true;
    this.scheduleNext();
    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  public playKeyTap(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playBell(698.46, 0.14, 0.025);
  }

  public playUnlockChime(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      window.setTimeout(() => this.playBell(n, 0.35, 0.04), i * 85);
    });
  }

  public playErrorBump(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playBell(261.63, 0.18, 0.03);
    window.setTimeout(() => this.playBell(220.0, 0.25, 0.03), 100);
  }
}

export const musicBox = new GentleMusicBox();
