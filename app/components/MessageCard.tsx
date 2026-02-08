"use client";

import { useMemo } from "react";
import { Frame } from "@/app/ui/Frame";
import { GlitchText } from "@/app/ui/GlitchText";
import { useTypewriter } from "@/app/hooks/useTypewriter";

export function MessageCard({
  headline,
  subheadline,
  wishes,
  commitLine,
  patchIndex,
  onPatch,
}: {
  headline: string;
  subheadline: string;
  wishes: string[];
  commitLine: string;
  patchIndex: number;
  onPatch: (idx: number) => void;
}) {
  const joined = useMemo(() => wishes.map((w) => `// ${w}`).join("\n"), [wishes]);
  const typed = useTypewriter(joined, 14, true);

  return (
    <Frame
      title={
        <div className="flex items-center justify-between w-full">
          <span>MESSAGE :: MODULE</span>
          <span className="text-[10px] opacity-70 whitespace-nowrap">
            PATCH={String(patchIndex + 1).padStart(2, "0")}
          </span>
        </div>
      }
      right={
        <>
          <button
            onClick={() => onPatch(0)}
            className="btn-interactive border border-[#00ff41] px-2 py-1 text-[10px] hover:bg-[#00ff41]/10"
          >
            PATCH_01
          </button>
          <button
            onClick={() => onPatch(1)}
            className="btn-interactive border border-[#00ff41] px-2 py-1 text-[10px] hover:bg-[#00ff41]/10"
          >
            PATCH_02
          </button>
          <button
            onClick={() => onPatch(2)}
            className="btn-interactive border border-[#00ff41] px-2 py-1 text-[10px] hover:bg-[#00ff41]/10"
          >
            PATCH_03
          </button>
        </>
      }
    >
      <div className="relative z-10 space-y-3">
        <GlitchText className="text-lg font-semibold tracking-[0.12em]">{headline}</GlitchText>

        <div className="text-xs tracking-[0.18em] text-[#00ff41]/80">{subheadline}</div>

        <pre className="whitespace-pre-wrap text-[12px] leading-relaxed text-[#00ff41]/85">
          {typed}
          <span className="ml-1 inline-block w-[8px] animate-pulse bg-[#00ff41] align-middle">&nbsp;</span>
        </pre>

        <div className="text-[10px] text-[#00ff41]/60">{commitLine}</div>
      </div>
    </Frame>
  );
}
