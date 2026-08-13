import { useCallback, useRef, useState } from "react";

/**
 * Synthesizes a short mechanical "shutter click" using the Web Audio API,
 * so the experience doesn't depend on shipping a binary audio asset.
 * Respects a user-toggleable mute state.
 */
export function useShutterSound() {
  const [muted, setMuted] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);

  const play = useCallback(() => {
    if (muted) return;
    try {
      const ctx = ctxRef.current ?? new (window.AudioContext || (window as any).webkitAudioContext)();
      ctxRef.current = ctx;

      const now = ctx.currentTime;
      const bufferSize = ctx.sampleRate * 0.05;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.18));
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 1200;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      noise.connect(filter).connect(gain).connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.09);

      // second, slightly delayed "click" to mimic mirror + shutter
      const noise2 = ctx.createBufferSource();
      noise2.buffer = buffer;
      const gain2 = ctx.createGain();
      gain2.gain.setValueAtTime(0.3, now + 0.06);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      noise2.connect(filter).connect(gain2).connect(ctx.destination);
      noise2.start(now + 0.06);
      noise2.stop(now + 0.14);
    } catch {
      // Web Audio unavailable — fail silently.
    }
  }, [muted]);

  return { play, muted, toggleMute: () => setMuted((m) => !m) };
}
