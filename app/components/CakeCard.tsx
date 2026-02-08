"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import { Frame } from "@/app/ui/Frame";

export function CakeCard({ age }: { age: number }) {
  const topRow = 11;
  const bottomRow = 10;
  const [lit, setLit] = useState(false);

  const ignite = () => setLit(true);

  return (
    <Frame
      title={
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4" />
          <span>FINAL_UI :: CAKE</span>
        </div>
      }
      right={
        <>
          <span className="text-[10px] text-[#00ff41]/70 whitespace-nowrap">AGE={age}</span>
          <button
            onClick={ignite}
            disabled={lit}
            className="btn-interactive border border-[#00ff41] px-2 py-1 text-[10px] hover:bg-[#00ff41]/10 disabled:opacity-50"
          >
            {lit ? "LIT=21/21" : "IGNITE_21"}
          </button>
        </>
      }
    >
      <div className="relative z-10">
        <svg viewBox="0 0 420 260" className="h-auto w-full" role="img" aria-label="Cake lineart">
          {/* Plate */}
          <g stroke="rgba(0,255,65,0.95)" strokeWidth="3" fill="none">
            <ellipse cx="210" cy="235" rx="160" ry="18" />
            <ellipse cx="210" cy="235" rx="120" ry="12" strokeWidth="2" opacity="0.9" />
          </g>

          {/* Bottom Tier */}
          <g stroke="rgba(0,255,65,0.95)" strokeWidth="3" fill="none">
            <path d="M 85 145 L 335 145 L 320 220 L 100 220 Z" />
            <path d="M 110 190 L 310 190" opacity="0.8" />
          </g>

          {/* Top Tier */}
          <g stroke="rgba(0,255,65,0.95)" strokeWidth="3" fill="none">
            <path d="M 125 95 L 295 95 L 285 145 L 135 145 Z" />
          </g>

          {/* Icing drip */}
          <g stroke="rgba(0,255,65,0.95)" strokeWidth="2" fill="none" opacity="0.95">
            <path
              d="M 125 110
               C 145 98, 160 122, 175 110
               C 190 98, 205 125, 220 110
               C 235 98, 250 123, 265 110
               C 280 98, 292 116, 295 110"
            />
          </g>

          {/* Candles + flames */}
          <g stroke="rgba(0,255,65,0.95)" strokeWidth="2" fill="none">
            {Array.from({ length: topRow }).map((_, i) => {
              const left = 145;
              const right = 275;
              const x = left + (i * (right - left)) / (topRow - 1);
              const yTop = 55;
              const yBot = 95;
              const flameY = 42;
              const delay = i * 0.05;

              return (
                <g key={`t-${i}`}>
                  <line x1={x} y1={yTop} x2={x} y2={yBot} />
                  <line x1={x} y1={yTop - 6} x2={x} y2={yTop} />
                  <motion.path
                    d={`M ${x} ${flameY}
                      C ${x - 5} ${flameY + 7}, ${x - 3} ${flameY + 14}, ${x} ${flameY + 18}
                      C ${x + 3} ${flameY + 14}, ${x + 5} ${flameY + 7}, ${x} ${flameY} Z`}
                    fill="rgba(0,255,65,0.28)"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={
                      lit
                        ? { opacity: [0.2, 1, 0.7, 1], scale: [0.7, 1.05, 0.95, 1] }
                        : { opacity: 0, scale: 0.6 }
                    }
                    transition={
                      lit
                        ? { delay, duration: 0.35, repeat: Infinity, repeatType: "mirror" }
                        : { duration: 0.2 }
                    }
                  />
                </g>
              );
            })}

            {Array.from({ length: bottomRow }).map((_, i) => {
              const left = 152;
              const right = 268;
              const x = left + (i * (right - left)) / (bottomRow - 1);
              const yTop = 70;
              const yBot = 95;
              const flameY = 58;
              const delay = (topRow + i) * 0.05;

              return (
                <g key={`b-${i}`}>
                  <line x1={x} y1={yTop} x2={x} y2={yBot} opacity="0.95" />
                  <line x1={x} y1={yTop - 6} x2={x} y2={yTop} opacity="0.95" />
                  <motion.path
                    d={`M ${x} ${flameY}
                      C ${x - 4} ${flameY + 6}, ${x - 2} ${flameY + 12}, ${x} ${flameY + 16}
                      C ${x + 2} ${flameY + 12}, ${x + 4} ${flameY + 6}, ${x} ${flameY} Z`}
                    fill="rgba(0,255,65,0.22)"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={
                      lit
                        ? { opacity: [0.2, 1, 0.7, 1], scale: [0.7, 1.05, 0.95, 1] }
                        : { opacity: 0, scale: 0.6 }
                    }
                    transition={
                      lit
                        ? { delay, duration: 0.35, repeat: Infinity, repeatType: "mirror" }
                        : { duration: 0.2 }
                    }
                  />
                </g>
              );
            })}
          </g>
        </svg>

        <div className="mt-2 text-[10px] text-[#00ff41]/70">// tap IGNITE_21 // candles={lit ? "ON" : "OFF"}</div>
      </div>
    </Frame>
  );
}
