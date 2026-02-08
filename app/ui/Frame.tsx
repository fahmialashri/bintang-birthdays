import React from "react";

export function Frame({
  title,
  right,
  children,
  className,
}: {
  title: React.ReactNode;
  right?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={["relative overflow-hidden border border-[#00ff41] bg-[#0a0a0a]", className].join(" ")}>
      <div
        className="
          flex min-h-[44px] flex-wrap items-center justify-between gap-2
          border-b border-[#00ff41]
          px-3 py-2
          text-xs text-[#00ff41]
        "
      >
        <div className="min-w-0 flex-1">
          <div className="truncate tracking-widest">{title}</div>
        </div>

        {right ? (
          <div className="flex flex-wrap items-center justify-end gap-2 text-[10px] text-[#00ff41]/80">
            {right}
          </div>
        ) : null}
      </div>

      <div className="p-3 sm:p-4">{children}</div>
    </div>
  );
}
