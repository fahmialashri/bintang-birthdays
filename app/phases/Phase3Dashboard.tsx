"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Activity, ShieldCheck } from "lucide-react";

import { Scanlines } from "@/app/ui/Scanlines";
import { GlitchText } from "@/app/ui/GlitchText";

import { PortraitCard } from "@/app/components/PortraitCard";
import { MessageCard } from "@/app/components/MessageCard";
import { CakeCard } from "@/app/components/CakeCard";
import { WaveformCard } from "@/app/components/WaveformCard";
import { LogsCard } from "@/app/components/LogsCard";

const reveal = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, staggerChildren: 0.06 } },
};

export function Phase3Dashboard({
  headerTitle,
  statusPills,
  portrait,
  message,
  rightSide,
  logs,
}: {
  headerTitle: string;
  statusPills: string[];
  portrait: { name: string; age: number; src: string };
  message: {
    headline: string;
    subheadline: string;
    commitLine: string;
    wishesByPatch: (patchIndex: number) => string[];
  };
  rightSide: {
    age: number;
    audioRef: React.RefObject<HTMLAudioElement | null>;
    audioActive: boolean;
  };
  logs: { title: string; lines: string[] };
}) {
  const [patchIndex, setPatchIndex] = useState(0);

  const activeWishes = useMemo(() => message.wishesByPatch(patchIndex), [message, patchIndex]);

  return (
    <section className="relative">
      <Scanlines />

      <motion.div variants={reveal} initial="hidden" animate="show" className="grid gap-4 sm:gap-5">
        {/* Header bar */}
        <div className="relative overflow-hidden border border-[#00ff41] bg-[#0a0a0a] px-3 py-3 sm:px-4 sm:py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-[220px] flex-1 items-center gap-2 text-xs tracking-widest">
              <Activity className="h-4 w-4" />
              <span className="truncate">{headerTitle}</span>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2">
              {statusPills.map((label) => (
                <div
                  key={label}
                  className="flex min-h-[28px] items-center gap-1 border border-[#00ff41] bg-[#0a0a0a] px-2.5 py-1.5 text-[10px] tracking-widest"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span className="whitespace-nowrap">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-2 text-[10px] text-[#00ff41]/60">
            <GlitchText delay={2.3}>// UI_MODE: DASHBOARD_GRID // INTERACTION: ENABLED</GlitchText>
          </div>

          <div className="mt-1 text-[10px] text-[#00ff41]/45">// Tap glowing elements to interact</div>
        </div>

        {/* Grid */}
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <PortraitCard name={portrait.name} age={portrait.age} src={portrait.src} />
          </div>

          <div className="lg:col-span-5">
            <MessageCard
              headline={message.headline}
              subheadline={message.subheadline}
              wishes={activeWishes}
              commitLine={message.commitLine}
              patchIndex={patchIndex}
              onPatch={setPatchIndex}
            />
          </div>

          <div className="grid gap-4 sm:gap-5 lg:col-span-3">
            <CakeCard age={rightSide.age} />
            <WaveformCard audioRef={rightSide.audioRef} active={rightSide.audioActive} />
          </div>
        </div>

        <LogsCard title={logs.title} logs={logs.lines} defaultCollapsed />
      </motion.div>
    </section>
  );
}
