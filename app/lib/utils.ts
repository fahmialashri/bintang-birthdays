export function randHexLine(cols = 52) {
  const hex = "0123456789ABCDEF";
  const parts: string[] = [];
  for (let i = 0; i < cols; i++) parts.push(hex[Math.floor(Math.random() * hex.length)]);
  const addr = Math.floor(Math.random() * 0xfffff)
    .toString(16)
    .toUpperCase()
    .padStart(5, "0");
  return `0x${addr}  ${parts.join("")}`;
}

export function progressBarText(percent: number) {
  const total = 10;
  const filled = Math.round((percent / 100) * total);
  const empty = total - filled;
  return `[${"█".repeat(filled)}${"░".repeat(empty)}]`;
}

export function tpl(s: string, vars: Record<string, string>) {
  let out = s;
  for (const k of Object.keys(vars)) out = out.replaceAll(`{${k}}`, vars[k]);
  return out;
}
