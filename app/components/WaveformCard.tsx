"use client";

import { useEffect, useRef } from "react";
import { AudioLines } from "lucide-react";
import { Frame } from "@/app/ui/Frame";

export function WaveformCard({
  audioRef,
  active,
}: {
  audioRef: React.RefObject<HTMLAudioElement | null>;
  active: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataRef = useRef<Uint8Array | null>(null);

  useEffect(() => {
    if (!active) return;
    const el = audioRef.current;
    if (!el) return;

    if (!audioCtxRef.current) {
      const AudioCtx = (window.AudioContext || (window as any).webkitAudioContext) as typeof AudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      analyser.smoothingTimeConstant = 0.8;
      analyserRef.current = analyser;

      const src = ctx.createMediaElementSource(el);
      src.connect(analyser);
      analyser.connect(ctx.destination);

      dataRef.current = new Uint8Array(analyser.fftSize);
    }

    const draw = () => {
      const canvas = canvasRef.current;
      const analyser = analyserRef.current;
      const data = dataRef.current;
      if (!canvas || !analyser || !data) return;

      const ctx2d = canvas.getContext("2d");
      if (!ctx2d) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);

      (analyser as any).getByteTimeDomainData(data);

      ctx2d.clearRect(0, 0, rect.width, rect.height);

      const midY = rect.height * 0.5;
      ctx2d.lineWidth = 1;
      ctx2d.strokeStyle = "rgba(0,255,65,0.35)";
      ctx2d.beginPath();
      ctx2d.moveTo(0, midY);
      ctx2d.lineTo(rect.width, midY);
      ctx2d.stroke();

      ctx2d.lineWidth = 2;
      ctx2d.strokeStyle = "rgba(0,255,65,0.95)";
      ctx2d.beginPath();

      const slice = rect.width / data.length;
      for (let i = 0; i < data.length; i++) {
        const v = data[i] / 128.0;
        const y = midY + (v - 1) * (rect.height * 0.35);
        const x = i * slice;
        if (i === 0) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [active, audioRef]);

  return (
    <Frame
      title={
        <div className="flex items-center gap-2">
          <AudioLines className="h-4 w-4" />
          <span>AUDIO_WAVEFORM</span>
        </div>
      }
      right="realtime"
    >
      <canvas ref={canvasRef} className="h-20 w-full border border-[#00ff41] bg-[#0a0a0a]" />
      <div className="mt-2 flex items-center justify-between text-[10px] text-[#00ff41]/70">
        <span>FFT=2048</span>
        <span>SMOOTH=0.8</span>
        <span>SYNC=ACTIVE</span>
      </div>
    </Frame>
  );
}
