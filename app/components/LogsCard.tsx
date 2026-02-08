"use client";

import { useEffect, useRef, useState } from "react";
import { Frame } from "@/app/ui/Frame";

export function LogsCard({
  title,
  logs,
  defaultCollapsed = true,
}: {
  title: string;
  logs: string[];
  defaultCollapsed?: boolean;
}) {
  const [open, setOpen] = useState(!defaultCollapsed);
  const ref = useRef<HTMLDivElement | null>(null);

  const toggle = () => setOpen((v) => !v);

  useEffect(() => {
    if (!open) return;
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [open]);

  const shown = open ? logs : logs.slice(0, Math.min(5, logs.length));

  return (
    <div ref={ref} className="relative">
      <Frame
        title={title}
        right={
          <button
            onClick={toggle}
            className="btn-interactive border border-[#00ff41] px-2 py-1 text-[10px] hover:bg-[#00ff41]/10"
          >
            {open ? "COLLAPSE_LOGS" : "EXPAND_LOGS"}
          </button>
        }
      >
        {/* z-10 to avoid scanlines “feels like overlay” on taps */}
        <div className="relative z-10 space-y-1 text-[11px] leading-relaxed text-[#00ff41]/75">
          {shown.map((l, idx) => (
            <div key={idx}>{l}</div>
          ))}
          {!open && logs.length > shown.length && (
            <div className="text-[10px] text-[#00ff41]/60">// … {logs.length - shown.length} more</div>
          )}
        </div>
      </Frame>
    </div>
  );
}
