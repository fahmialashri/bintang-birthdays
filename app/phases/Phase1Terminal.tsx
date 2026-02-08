"use client";

import { Terminal } from "lucide-react";
import { Scanlines } from "@/app/ui/Scanlines";
import { useTypewriter } from "@/app/hooks/useTypewriter";

export function Phase1Terminal({
  line,
  button,
  footLeft,
  footRight,
  onRun,
}: {
  line: string;
  button: string;
  footLeft: string;
  footRight: string;
  onRun: () => void;
}) {
  const initText = useTypewriter(line, 45, true);

  return (
    <section className="relative">
      <Scanlines />
      <div className="border border-[#00ff41] bg-[#0a0a0a] p-4">
        <div className="mb-3 flex items-center gap-2 text-xs text-[#00ff41]/80">
          <Terminal className="h-4 w-4" />
          <span className="tracking-widest">TERMINAL_SESSION</span>
        </div>

        <div className="border border-[#00ff41] bg-[#0a0a0a] p-3">
          <div className="text-[11px] leading-relaxed text-[#00ff41]/90">
            <span className="text-[#00ff41]">
              {initText}
              <span className="ml-1 inline-block w-[8px] animate-pulse bg-[#00ff41] align-middle">
                &nbsp;
              </span>
            </span>
          </div>
          <div className="mt-2 text-[10px] text-[#00ff41]/70">// awaiting user authorization...</div>
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={onRun}
            className="btn-interactive w-full border-2 border-[#00ff41] bg-[#0a0a0a] px-4 py-4 text-left font-mono text-sm tracking-widest text-[#00ff41]"
          >
            [ {button} ]
            <div className="mt-1 text-[10px] text-[#00ff41]/70">// click_to_execute // audio_boot_if_available</div>
          </button>

          <div className="mt-3 flex items-center justify-between text-[10px] text-[#00ff41]/60">
            <span>{footLeft}</span>
            <span>{footRight}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
