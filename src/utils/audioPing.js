// Modern Web Audio API Synthesizer for "Ping" Sound Effect
// Creates a clean, crisp, pleasant high-tech chime with zero external audio files.

let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  return audioCtx;
}

/**
 * Play a high-definition musical "Ping" notification chime
 * Synthesizes a crisp, professional dual-tone bell ping (high-tech feedback)
 */
export function playPingSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const executePingChime = () => {
      try {
        const now = ctx.currentTime;

        // Primary bell oscillator (fundamental tone)
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();

        // Secondary harmonic overtone oscillator (shimmer)
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();

        // Tertiary ultra-sparkle chime for professional crispness
        const osc3 = ctx.createOscillator();
        const gain3 = ctx.createGain();

        // Acoustic lowpass filter to eliminate any click artifacts
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(3600, now);

        // Oscillator 1: High fundamental ping (B5 -> E6 crystal chime)
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(987.77, now);
        osc1.frequency.exponentialRampToValueAtTime(1318.51, now + 0.07);

        // Gain 1 envelope: snappy attack, smooth decay
        gain1.gain.setValueAtTime(0.0001, now);
        gain1.gain.linearRampToValueAtTime(0.32, now + 0.012);
        gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

        // Oscillator 2: Harmonic sparkle (B6 harmonic chime)
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1975.53, now);
        osc2.frequency.exponentialRampToValueAtTime(2637.02, now + 0.09);

        // Gain 2 envelope
        gain2.gain.setValueAtTime(0.0001, now);
        gain2.gain.linearRampToValueAtTime(0.14, now + 0.015);
        gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);

        // Oscillator 3: Soft ambient presence
        osc3.type = 'triangle';
        osc3.frequency.setValueAtTime(1318.51, now);

        // Gain 3 envelope
        gain3.gain.setValueAtTime(0.0001, now);
        gain3.gain.linearRampToValueAtTime(0.06, now + 0.02);
        gain3.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

        // Connect nodes to audio graph
        osc1.connect(gain1);
        gain1.connect(filter);

        osc2.connect(gain2);
        gain2.connect(filter);

        osc3.connect(gain3);
        gain3.connect(filter);

        filter.connect(ctx.destination);

        // Start oscillators synchronously
        osc1.start(now);
        osc2.start(now);
        osc3.start(now);

        // Stop after decay envelope finishes
        osc1.stop(now + 0.46);
        osc2.stop(now + 0.46);
        osc3.stop(now + 0.46);
      } catch (innerErr) {
        // quiet ignore
      }
    };

    // Ensure AudioContext is resumed before scheduling on mobile touch/click
    if (ctx.state === 'suspended') {
      ctx.resume().then(executePingChime).catch(executePingChime);
    } else {
      executePingChime();
    }
  } catch (err) {
    console.warn('Audio Ping playback warning:', err);
  }
}
