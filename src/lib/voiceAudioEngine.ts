"use client";

/**
 * Lightweight Web Audio API Telephony & Voice Cadence Synthesizer.
 * Generates zero-asset, instant-loading call audio (ringback pulse -> warm
 * modulated conversational voice cadence -> calendar confirmation chime)
 * so Voice AI demos play reliably offline and on every browser.
 */
export class VoiceDemoSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscPrimary: OscillatorNode | null = null;
  private oscFormant: OscillatorNode | null = null;
  private lfo: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;
  private pulseTimer: number | null = null;
  private isPlaying = false;

  public start(getElapsedSeconds: () => number) {
    if (this.isPlaying) return;
    if (typeof window === "undefined") return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.08;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.value = 680;
    bandpass.Q.value = 1.4;

    const oscPrimary = ctx.createOscillator();
    oscPrimary.type = "triangle";
    oscPrimary.frequency.value = 165;

    const oscFormant = ctx.createOscillator();
    oscFormant.type = "sine";
    oscFormant.frequency.value = 340;

    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 5.2;

    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.045;

    lfo.connect(lfoGain);
    lfoGain.connect(masterGain.gain);

    oscPrimary.connect(bandpass);
    oscFormant.connect(bandpass);
    bandpass.connect(masterGain);
    masterGain.connect(ctx.destination);

    oscPrimary.start();
    oscFormant.start();
    lfo.start();

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.oscPrimary = oscPrimary;
    this.oscFormant = oscFormant;
    this.lfo = lfo;
    this.lfoGain = lfoGain;
    this.isPlaying = true;

    const tickCadence = () => {
      if (!this.isPlaying || !this.ctx || !this.oscPrimary || !this.oscFormant || !this.masterGain) {
        return;
      }

      const t = getElapsedSeconds();
      const now = this.ctx.currentTime;

      // 0..1.4s: crisp dual-tone telephony pickup ring + connect click
      if (t < 1.3) {
        this.oscPrimary.frequency.setTargetAtTime(440, now, 0.02);
        this.oscFormant.frequency.setTargetAtTime(480, now, 0.02);
        this.masterGain.gain.setTargetAtTime(t < 0.9 ? 0.04 : 0.01, now, 0.03);
      } else if (t >= 26.2) {
        // 26.2..28s: warm double confirmation chime for booked calendar slot
        this.oscPrimary.frequency.setTargetAtTime(523.25, now, 0.02);
        this.oscFormant.frequency.setTargetAtTime(659.25, now, 0.02);
        this.masterGain.gain.setTargetAtTime(0.055, now, 0.04);
      } else {
        // Conversational alternation: AI Agent (warm 155-190Hz) vs Prospect (210-250Hz)
        const isProspect = (t >= 6 && t < 12) || (t >= 20 && t < 24);
        const basePitch = isProspect ? 215 : 158;
        const syllableWave = Math.sin(t * 7.5) * 18 + Math.cos(t * 3.1) * 9;
        const pauseGate = Math.abs(Math.sin(t * 2.2)) > 0.2 ? 0.052 : 0.008;

        this.oscPrimary.frequency.setTargetAtTime(basePitch + syllableWave, now, 0.05);
        this.oscFormant.frequency.setTargetAtTime(
          (basePitch + syllableWave) * 2.05,
          now,
          0.05
        );
        this.masterGain.gain.setTargetAtTime(pauseGate, now, 0.04);
      }
    };

    tickCadence();
    this.pulseTimer = window.setInterval(tickCadence, 120);
  }

  public stop() {
    this.isPlaying = false;
    if (this.pulseTimer !== null) {
      window.clearInterval(this.pulseTimer);
      this.pulseTimer = null;
    }
    try {
      this.oscPrimary?.stop();
      this.oscFormant?.stop();
      this.lfo?.stop();
      this.ctx?.close();
    } catch {
      // Ignore already stopped audio nodes
    }
    this.ctx = null;
    this.masterGain = null;
    this.oscPrimary = null;
    this.oscFormant = null;
    this.lfo = null;
    this.lfoGain = null;
  }
}

export function getWaveformBars(count = 44, progress = 0): number[] {
  const bars: number[] = [];
  for (let i = 0; i < count; i++) {
    const ratio = i / count;
    const envelope = Math.sin(ratio * Math.PI);
    const wave =
      0.35 +
      0.45 * Math.abs(Math.sin(i * 0.65 + progress * 8)) +
      0.2 * Math.abs(Math.cos(i * 1.15 - progress * 5));
    bars.push(Math.min(1, Math.max(0.16, wave * (0.55 + 0.45 * envelope))));
  }
  return bars;
}
