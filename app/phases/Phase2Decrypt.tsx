"use client";

import { motion, Variants } from "framer-motion";
import { LoaderCircle } from "lucide-react";
import { Scanlines } from "@/app/ui/Scanlines";
import { useInterval } from "@/app/hooks/useInterval";
import { progressBarText, randHexLine } from "@/app/lib/utils";
import { useEffect, useState } from "react";

const glitchVariants: Variants = {
  idle: { x: 0, y: 0, opacity: 1 },
  glitch: {
    opacity: [1, 0.7, 1, 0.55, 1],
    x: [0, -2, 3, -1, 0],
    y: [0, 1, -2, 2, 0],
    transition: { duration: 0.35 },
  },
};

export function Phase2Decrypt({
  ms,
  title,
  complete,
  checksumRunning,
  checksumDone,
  onDone,
}: {
  ms: number;
  title: string;
  complete: string;
  checksumRunning: string;
  checksumDone: string;
  onDone: () => void;
}) {
  const [lines, setLines] = useState<string[]>(() => Array.from({ length: 20 }, () => randHexLine()));
  const [pct, setPct] = useState(0);

  useInterval(() => {
    setLines((prev) => {
      const next = prev.slice(1);
      next.push(randHexLine());
      return next;
    });
  }, 35);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;

    const keyframes = [
      { t: 0.0, p: 0 },
      { t: 0.18, p: 18 },
      { t: 0.28, p: 22 },
      { t: 0.52, p: 68 },
      { t: 0.62, p: 73 },
      { t: 0.78, p: 92 },
      { t: 0.9, p: 96 },
      { t: 1.0, p: 100 },
    ];

    const lerp = (a: number, b: number, x: number) => a + (b - a) * x;

    const sample = (u: number) => {
      let i = 0;
      while (i < keyframes.length - 1 && u > keyframes[i + 1].t) i++;
      const a = keyframes[i];
      const b = keyframes[Math.min(i + 1, keyframes.length - 1)];
      const span = Math.max(1e-6, b.t - a.t);
      const x = Math.min(1, Math.max(0, (u - a.t) / span));
      const eased = 1 - Math.pow(1 - x, 3);
      const jitter = u < 0.92 ? (Math.random() - 0.5) * 1.8 : (Math.random() - 0.5) * 0.5;
      return Math.max(0, Math.min(100, Math.round(lerp(a.p, b.p, eased) + jitter)));
    };

    const tick = (t: number) => {
      const u = Math.min(1, (t - start) / ms);
      const next = sample(u);
      setPct((prev) => (next < prev ? prev : next));
      if (u < 1) raf = requestAnimationFrame(tick);
      else {
        setPct(100);
        setTimeout(onDone, 520);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ms, onDone]);

  const checksum = pct === 100 ? checksumDone : checksumRunning;

  return (
    <section className="relative min-h-[70dvh]">
      <Scanlines />
      <div className="border border-[#00ff41] bg-[#0a0a0a]">
        <div className="border-b border-[#00ff41] px-3 py-2 text-xs tracking-widest">DATA_STREAM :: ACTIVE</div>

        <div className="relative h-[52dvh] overflow-hidden">
          <pre className="h-full w-full select-none whitespace-pre-wrap break-words px-3 py-3 text-[11px] leading-[1.1rem] text-[#00ff41]/70">
            {lines.join("\n")}
          </pre>

          <motion.div
            className="pointer-events-none absolute left-3 top-6 flex flex-col gap-2"
            variants={glitchVariants}
            initial="idle"
            animate="glitch"
            transition={{ repeat: Infinity, repeatDelay: 0.32 }}
          >
            <div className="w-fit border border-[#00ff41] bg-[#0a0a0a] px-2 py-1 text-[10px]">FRAG::0xA1</div>
            <div className="w-fit border border-[#00ff41] bg-[#0a0a0a] px-2 py-1 text-[10px]">FRAG::0xC9</div>
          </motion.div>
        </div>

        <div className="border-t border-[#00ff41] p-3">
          <motion.div
            className="border border-[#00ff41] bg-[#0a0a0a] p-3"
            variants={glitchVariants}
            initial="idle"
            animate="glitch"
            transition={{ repeat: Infinity, repeatDelay: 0.55 }}
          >
            <div className="mb-2 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <LoaderCircle className="h-4 w-4 animate-spin" />
                <span className="tracking-widest">{title}</span>
              </div>
              <span className="text-[#00ff41]/70">{pct}%</span>
            </div>

            <div className="h-4 w-full border border-[#00ff41] bg-[#0a0a0a] p-[2px]">
              <motion.div
                className="h-full bg-[#00ff41]"
                initial={{ width: "0%" }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.08, ease: "linear" }}
              />
            </div>

            <div className="mt-2 text-[10px] text-[#00ff41]/70">
              {progressBarText(pct)} // checksum: {checksum} // entropy: HIGH
            </div>

            {pct === 100 && (
              <motion.div
                className="mt-2 border border-[#00ff41] bg-[#0a0a0a] px-2 py-1 text-[10px]"
                variants={glitchVariants}
                initial="idle"
                animate="glitch"
              >
                {complete}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
