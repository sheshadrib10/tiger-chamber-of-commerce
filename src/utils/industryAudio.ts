/**
 * Web Audio API Synthesizer Engine inspired by Nathan Micay's score for HBO's "Industry".
 * Combines driving 122 BPM pulsing analog bass, emotional sweeping synth pads,
 * shimmering arpeggiated tension, and tight electronic percussion.
 */

class IndustrySoundtrackEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private masterGain: GainNode | null = null;
  private step = 0;

  // D minor -> Bb major -> C major -> A minor progression (emotional financial tension)
  private readonly chords = [
    { bass: 73.42, notes: [293.66, 349.23, 440.00, 523.25] }, // Dm7 (D2, D4 F4 A4 C5)
    { bass: 58.27, notes: [233.08, 293.66, 349.23, 440.00] }, // Bbmaj7
    { bass: 65.41, notes: [261.63, 329.63, 392.00, 493.88] }, // Cmaj7
    { bass: 55.00, notes: [220.00, 261.63, 329.63, 392.00] }, // Am7
  ];

  public start() {
    if (this.isPlaying) return;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    this.masterGain.gain.exponentialRampToValueAtTime(0.45, this.ctx.currentTime + 1.2);
    this.masterGain.connect(this.ctx.destination);

    this.isPlaying = true;
    this.step = 0;

    // 122 BPM -> 16th note interval = 60 / 122 / 4 * 1000 ≈ 122.95 ms
    const stepMs = (60 / 122 / 4) * 1000;
    this.scheduleStep();
    this.timerId = window.setInterval(() => {
      this.scheduleStep();
    }, stepMs);
  }

  public stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  private scheduleStep() {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;

    const now = this.ctx.currentTime;
    const barStep = this.step % 16;
    const chordIdx = Math.floor((this.step / 16) % this.chords.length);
    const chord = this.chords[chordIdx];

    // 1. Driving Kick on 0, 4, 8, 12
    if (barStep % 4 === 0) {
      this.triggerKick(now);
    }

    // 2. Crisp Off-beat Hi-Hat on 2, 6, 10, 14
    if (barStep % 4 === 2) {
      this.triggerHat(now, 0.06);
    } else if (barStep % 2 === 1) {
      this.triggerHat(now, 0.02);
    }

    // 3. Pulsing Analog Bassline (16th note drive)
    if (barStep % 2 === 0 || barStep === 7 || barStep === 15) {
      const octaveBoost = barStep % 4 === 2 ? 2 : 1;
      this.triggerBass(now, chord.bass * octaveBoost, barStep);
    }

    // 4. Shimmering "Industry" Emotional Synth Arpeggio
    const arpNote = chord.notes[barStep % chord.notes.length];
    const arpOctave = barStep >= 8 ? 2 : 1;
    this.triggerArp(now, arpNote * arpOctave, (this.step % 64) / 64);

    // 5. Sweeping Warm Pad on start of each bar
    if (barStep === 0) {
      this.triggerPad(now, chord.notes);
    }

    this.step++;
  }

  private triggerKick(time: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, time);
    osc.frequency.exponentialRampToValueAtTime(38, time + 0.12);

    gain.gain.setValueAtTime(0.55, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.25);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.26);
  }

  private triggerHat(time: number, vol: number) {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = this.ctx.sampleRate * 0.04;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(7500, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(time);
  }

  private triggerBass(time: number, freq: number, barStep: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    const cutoff = 320 + Math.sin(barStep * 0.4) * 180;
    filter.frequency.setValueAtTime(cutoff, time);
    filter.frequency.exponentialRampToValueAtTime(140, time + 0.14);
    filter.Q.setValueAtTime(4.5, time);

    gain.gain.setValueAtTime(0.24, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.16);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.17);
  }

  private triggerArp(time: number, freq: number, cyclePos: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 1.003, time); // Analog detune

    filter.type = 'lowpass';
    const openCutoff = 900 + cyclePos * 2200;
    filter.frequency.setValueAtTime(openCutoff, time);
    filter.frequency.exponentialRampToValueAtTime(450, time + 0.22);
    filter.Q.setValueAtTime(2.5, time);

    gain.gain.setValueAtTime(0.09, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.24);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + 0.25);
    osc2.stop(time + 0.25);
  }

  private triggerPad(time: number, notes: number[]) {
    if (!this.ctx || !this.masterGain) return;
    notes.slice(0, 3).forEach((freq) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq / 2, time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(520, time);
      filter.frequency.linearRampToValueAtTime(1100, time + 1.0);
      filter.frequency.linearRampToValueAtTime(450, time + 1.9);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.055, time + 0.5);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 1.95);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(time);
      osc.stop(time + 1.97);
    });
  }
}

export const industryAudio = new IndustrySoundtrackEngine();
