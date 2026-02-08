"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ScanLine, Terminal } from "lucide-react";

import type { Phase } from "@/app/lib/types";
import { useConfig } from "@/app/hooks/useConfig";
import { Phase1Terminal } from "@/app/phases/Phase1Terminal";
import { Phase2Decrypt } from "@/app/phases/Phase2Decrypt";
import { Phase3Dashboard } from "@/app/phases/Phase3Dashboard";

const screenFade = {
  initial: { opacity: 0, scale: 0.995 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, scale: 1.005, transition: { duration: 0.2 } },
};

function UnlockShutter({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[60]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          <motion.div
            className="absolute left-0 top-0 h-1/2 w-full border-b-2 border-[#00ff41] bg-[#0a0a0a]"
            initial={{ y: 0 }}
            animate={{ y: "-100%" }}
            transition={{ duration: 0.55, ease: [0.2, 0.9, 0.2, 1] }}
          />
          <motion.div
            className="absolute bottom-0 left-0 h-1/2 w-full border-t-2 border-[#00ff41] bg-[#0a0a0a]"
            initial={{ y: 0 }}
            animate={{ y: "100%" }}
            transition={{ duration: 0.55, ease: [0.2, 0.9, 0.2, 1] }}
          />
          <motion.div
            className="absolute left-0 top-1/2 h-[2px] w-full bg-[#00ff41]"
            initial={{ opacity: 0.2, scaleX: 0.2 }}
            animate={{ opacity: [0.2, 1, 0.4], scaleX: [0.2, 1, 0.6] }}
            transition={{ duration: 0.55 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Page() {
  const { config, computed, wishesByPatch } = useConfig();

  const [phase, setPhase] = useState<Phase>("INITIALIZING_ACCESS");
  const [audioStarted, setAudioStarted] = useState(false);
  const [shutter, setShutter] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // reserved for extra global init if needed
  }, []);

  async function startAudio() {
    try {
      const el = audioRef.current;
      if (!el) return;
      await el.play();
      setAudioStarted(true);
    } catch {
      setAudioStarted(false);
    }
  }

  async function handleRun() {
    await startAudio();
    setPhase("DECRYPTING_DATA_STREAM");
  }

  useEffect(() => {
    if (phase !== "FULL_REVEAL") return;

    setShutter(true);
    const t1 = setTimeout(() => setShutter(false), 650);
    const t2 = setTimeout(() => window.scrollTo({ top: 120, behavior: "smooth" }), 950);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [phase]);

  return (
    <>
      <style jsx global>{`
        :root {
          --bg: ${config.theme.bg};
          --green: ${config.theme.green};
        }
        html,
        body {
          background: var(--bg);
        }

        /* ====== SAFE AREA (mobile notch/home bar) ====== */
        .pb-safe {
          padding-bottom: 16px;
        }
        @supports (padding: env(safe-area-inset-bottom)) {
          .pb-safe {
            padding-bottom: calc(env(safe-area-inset-bottom) + 16px);
          }
        }

        /* ====== SCANLINES ====== */
        .scanlines::before {
          content: "";
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0) 0px,
            rgba(0, 0, 0, 0) 2px,
            rgba(0, 0, 0, 0.18) 3px
          );
          mix-blend-mode: multiply;
          opacity: 0.75;
          pointer-events: none;
        }
        .scanlines::after {
          content: "";
          position: absolute;
          inset: -40%;
          background: linear-gradient(
            90deg,
            rgba(0, 255, 65, 0) 0%,
            rgba(0, 255, 65, 0.08) 45%,
            rgba(0, 255, 65, 0) 60%
          );
          transform: rotate(8deg);
          animation: sweep 4.5s linear infinite;
          pointer-events: none;
          opacity: 0.55;
        }
        @keyframes sweep {
          0% {
            transform: translateX(-20%) rotate(8deg);
          }
          100% {
            transform: translateX(20%) rotate(8deg);
          }
        }

        /* ====== INTERACTIVE BUTTON SYSTEM ====== */
        .btn-interactive {
          position: relative;
          transition: transform 0.15s ease, box-shadow 0.25s ease, background-color 0.25s ease,
            opacity 0.25s ease;
          animation: pulseIdle 2.2s ease-in-out infinite;
          will-change: box-shadow, opacity, transform;
        }
        .btn-interactive::after {
          content: "";
          position: absolute;
          inset: -2px;
          border: 1px solid rgba(0, 255, 65, 0.35);
          opacity: 0;
          transition: opacity 0.25s ease;
          pointer-events: none;
        }
        .btn-interactive:hover {
          background-color: rgba(0, 255, 65, 0.12);
          box-shadow: 0 0 18px rgba(0, 255, 65, 0.45);
          animation: none;
        }
        .btn-interactive:hover::after {
          opacity: 1;
        }
        .btn-interactive:active {
          transform: translateY(1px);
        }
        .btn-interactive:disabled {
          animation: none;
          opacity: 0.5;
          box-shadow: none;
        }
        @keyframes pulseIdle {
          0% {
            box-shadow: 0 0 0 rgba(0, 255, 65, 0.15);
            opacity: 0.85;
          }
          50% {
            box-shadow: 0 0 14px rgba(0, 255, 65, 0.35);
            opacity: 1;
          }
          100% {
            box-shadow: 0 0 0 rgba(0, 255, 65, 0.15);
            opacity: 0.85;
          }
        }
      `}</style>

      <audio ref={audioRef} src={config.assets.audioSrc} loop preload="auto" />
      <UnlockShutter show={shutter} />

      <main className="min-h-dvh w-full bg-[#0a0a0a] text-[#00ff41] pb-safe">
        <div className="mx-auto w-full max-w-[1040px] px-4 py-4 sm:px-6">
          {/* Top bar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border border-[#00ff41] bg-[#0a0a0a] px-3 py-2">
            <div className="flex min-w-[220px] flex-1 items-center gap-2">
              <Terminal className="h-4 w-4" />
              <span className="truncate text-xs tracking-widest">
                {config.person.name.toUpperCase()}_SYSTEM_UPDATE_V{config.person.version}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-[#00ff41]/70">
              <ScanLine className="h-4 w-4" />
              <span>SCANLINES: ON</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {phase === "INITIALIZING_ACCESS" && (
              <motion.div key="p1" variants={screenFade} initial="initial" animate="animate" exit="exit">
                <Phase1Terminal
                  line={config.copy.phase1.line}
                  button={config.copy.phase1.button}
                  footLeft={config.copy.phase1.footLeft}
                  footRight={config.copy.phase1.footRight}
                  onRun={handleRun}
                />
              </motion.div>
            )}

            {phase === "DECRYPTING_DATA_STREAM" && (
              <motion.div key="p2" variants={screenFade} initial="initial" animate="animate" exit="exit">
                <Phase2Decrypt
                  ms={config.copy.phase2.ms}
                  title={config.copy.phase2.title}
                  complete={config.copy.phase2.complete}
                  checksumRunning={config.copy.phase2.checksumRunning}
                  checksumDone={config.copy.phase2.checksumDone}
                  onDone={() => setPhase("FULL_REVEAL")}
                />
              </motion.div>
            )}

            {phase === "FULL_REVEAL" && (
              <motion.div key="p3" variants={screenFade} initial="initial" animate="animate" exit="exit">
                <Phase3Dashboard
                  headerTitle={config.copy.phase3.headerTitle}
                  statusPills={config.copy.phase3.statusPills}
                  portrait={{
                    name: config.person.name,
                    age: config.person.age,
                    src: config.assets.portraitSrc,
                  }}
                  message={{
                    headline: computed.headline,
                    subheadline: computed.subheadline,
                    commitLine: config.copy.phase3.commitLine,
                    wishesByPatch,
                  }}
                  rightSide={{
                    age: config.person.age,
                    audioRef,
                    audioActive: audioStarted,
                  }}
                  logs={{
                    title: config.copy.phase3.postLogsTitle,
                    lines: computed.postLogs,
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-5 border border-[#00ff41] bg-[#0a0a0a] px-3 py-2 text-[10px] text-[#00ff41]/80 font-mono tracking-tighter">
  [CREDITS]: Specially made by your 24/7 tech support — Fahmi.
</div>
        </div>
      </main>
    </>
  );
}
