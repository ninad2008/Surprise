// Romantic Synth - Procedural sound effects using Web Audio API
// No external audio files needed - all sounds are synthesized in real-time

class RomanticSynth {
  private audioCtx: AudioContext | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    
    if (!this.audioCtx || this.audioCtx.state === "closed") {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return null;
      this.audioCtx = new AudioContextClass();
    }

    // Resume context if suspended (browser autoplay policy)
    if (this.audioCtx && this.audioCtx.state === "suspended") {
      this.audioCtx.resume().catch(() => {});
    }

    return this.audioCtx;
  }

  /**
   * A magical sparkle "ding" tone — like a fairy wand or wind chime
   * Plays a gentle ascending arpeggio: C5 - E5 - G5 - C6
   */
  playSparkleTone() {
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    const startTime = ctx.currentTime;
    const noteSpacing = 0.08;
    const noteDuration = 0.6;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.18, startTime);
    masterGain.connect(ctx.destination);

    notes.forEach((freq, i) => {
      const noteStart = startTime + i * noteSpacing;
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, noteStart);

      // Envelope: quick attack, gentle decay
      gain.gain.setValueAtTime(0.0001, noteStart);
      gain.gain.exponentialRampToValueAtTime(0.4, noteStart + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + noteDuration);

      // Add gentle shimmer with a higher harmonic
      const harmonicOsc = ctx.createOscillator();
      const harmonicGain = ctx.createGain();
      harmonicOsc.type = "sine";
      harmonicOsc.frequency.setValueAtTime(freq * 2, noteStart);
      harmonicGain.gain.setValueAtTime(0.0001, noteStart);
      harmonicGain.gain.exponentialRampToValueAtTime(0.12, noteStart + 0.02);
      harmonicGain.gain.exponentialRampToValueAtTime(0.0001, noteStart + noteDuration);

      osc.connect(gain);
      gain.connect(masterGain);
      harmonicOsc.connect(harmonicGain);
      harmonicGain.connect(masterGain);

      osc.start(noteStart);
      osc.stop(noteStart + noteDuration);
      harmonicOsc.start(noteStart);
      harmonicOsc.stop(noteStart + noteDuration);
    });
  }

  /**
   * A soft typewriter "tick" sound
   */
  playTypewriterTick() {
    const ctx = this.getContext();
    if (!ctx) return;

    const startTime = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(800 + Math.random() * 100, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.05, startTime + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + 0.05);
  }

  /**
   * Soft heartbeat thump
   */
  playHeartbeat() {
    const ctx = this.getContext();
    if (!ctx) return;

    const startTime = ctx.currentTime;

    [0, 0.15].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(60, startTime + offset);
      osc.frequency.exponentialRampToValueAtTime(40, startTime + offset + 0.1);

      gain.gain.setValueAtTime(0.0001, startTime + offset);
      gain.gain.exponentialRampToValueAtTime(0.4, startTime + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + offset + 0.15);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime + offset);
      osc.stop(startTime + offset + 0.2);
    });
  }
}

export const romanticSynth = new RomanticSynth();
