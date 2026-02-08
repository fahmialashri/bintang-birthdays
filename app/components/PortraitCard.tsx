"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { Frame } from "@/app/ui/Frame";
import { Scanlines } from "@/app/ui/Scanlines";

export function PortraitCard({ name, age, src }: { name: string; age: number; src: string }) {
  const [scanned, setScanned] = useState(false);
  const [sweeping, setSweeping] = useState(false);

  const runScan = () => {
    setSweeping(true);
    setTimeout(() => {
      setScanned(true);
      setTimeout(() => setSweeping(false), 250);
    }, 520);
  };

  return (
    <div className="relative">
      <Scanlines />
      <Frame
        title={
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" />
            <span>PORTRAIT_CAPTURE</span>
          </div>
        }
        right={
          <>
            <span className="text-[10px] text-[#00ff41]/70 whitespace-nowrap">
              SIG: {name.toUpperCase().slice(0, 6)}-{age}
            </span>
            <button
              onClick={runScan}
              disabled={scanned}
              className="btn-interactive border border-[#00ff41] px-2 py-1 text-[10px] hover:bg-[#00ff41]/10 disabled:opacity-50"
            >
              {scanned ? "SCANNED" : "SCAN_REVEAL"}
            </button>
          </>
        }
      >
        {/* IMPORTANT: z-10 so scanlines overlay never blocks content */}
        <div className="relative z-10">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#00ff41] bg-[#0a0a0a]">
            <img
              src={src}
              alt={`${name} portrait`}
              className={[
                "h-full w-full object-cover grayscale transition-all duration-500",
                scanned ? "contrast-150 brightness-95 blur-0" : "contrast-125 brightness-75 blur-[1.5px] opacity-90",
              ].join(" ")}
            />

            {sweeping && (
              <motion.div
                className="pointer-events-none absolute inset-0"
                initial={{ x: "-120%" }}
                animate={{ x: "120%" }}
                transition={{ duration: 0.6, ease: "linear" }}
                style={{
                  background:
                    "linear-gradient(90deg, rgba(0,255,65,0) 0%, rgba(0,255,65,0.22) 45%, rgba(0,255,65,0) 70%)",
                  mixBlendMode: "screen",
                }}
              />
            )}

            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-2 top-2 h-6 w-6 border-l-2 border-t-2 border-[#00ff41]" />
              <div className="absolute right-2 top-2 h-6 w-6 border-r-2 border-t-2 border-[#00ff41]" />
              <div className="absolute bottom-2 left-2 h-6 w-6 border-b-2 border-l-2 border-[#00ff41]" />
              <div className="absolute bottom-2 right-2 h-6 w-6 border-b-2 border-r-2 border-[#00ff41]" />
            </div>
          </div>

          <div className="mt-2 text-[10px] text-[#00ff41]/70">
            // tap SCAN_REVEAL // scan_state={scanned ? "REVEALED" : "LOCKED"}
          </div>
        </div>
      </Frame>
    </div>
  );
}
