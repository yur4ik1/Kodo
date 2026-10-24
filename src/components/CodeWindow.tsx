import type { ReactNode } from "react";
import Icon, { type IconName } from "./Icon";

/* Syntax colours on the navy editor. A code line marks a token as
   [[kw:const]]; everything unmarked is plain text. */
const TOKEN = {
  kw: "text-[#b79dff]",
  fn: "text-[#7fd3fa]",
  str: "text-[#f0c98d]",
  prop: "text-[#c9b8ff]",
  num: "text-[#f8a5c2]",
  cm: "text-[#6b7197] italic",
} as const;

const LANG = {
  ts: { label: "TS", className: "bg-[#3178c6] text-white" },
  js: { label: "JS", className: "bg-[#f0db4f] text-[#1b1b1b]" },
  html: { label: "<>", className: "bg-[#e44d26] text-white" },
} as const;

const ACTIVITY: IconName[] = ["files", "search", "git-branch", "layout-grid", "ellipsis"];

function CodeLine({ src }: { src: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of src.matchAll(/\[\[(\w+):(.*?)\]\]/g)) {
    if (m.index > last) parts.push(src.slice(last, m.index));
    parts.push(
      <span key={m.index} className={TOKEN[m[1] as keyof typeof TOKEN]}>
        {m[2]}
      </span>
    );
    last = m.index + m[0].length;
  }
  if (last < src.length) parts.push(src.slice(last));
  return <>{parts}</>;
}

/* Dark editor window from the brand reference: a tab, the activity bar,
   numbered code with one highlighted line, optional terminal output (real
   text, read by screen readers) and an indigo status bar. */
export default function CodeWindow({
  file,
  lang,
  path,
  lines,
  highlight,
  output,
  status,
  className = "",
}: {
  file: string;
  lang: keyof typeof LANG;
  /** breadcrumb above the code, e.g. ["app", "[...slug]", "page.tsx"] */
  path?: string[];
  lines: string[];
  /** 1-based line with the selection band */
  highlight?: number;
  /** terminal lines, each with a green check */
  output?: string[];
  /** right side of the status bar */
  status?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[18px] border border-[#2a2f57] bg-[#14182c] text-[#dfe3fb] shadow-[0_50px_100px_-30px_rgba(16,20,40,.55),inset_0_1px_0_rgba(255,255,255,.06)] ${className}`}
    >
      <div aria-hidden="true">
        <div className="flex h-[42px] items-end bg-[#1c2040] pr-2 pl-4">
          <span className="flex gap-[7px] self-center">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
          </span>
          <span className="ml-5 flex h-[34px] items-center gap-2 rounded-t-[9px] bg-[#14182c] px-3.5 text-[13px] text-[#e3e6fb]">
            <span className={`grid h-[15px] min-w-[19px] place-items-center rounded-[3px] px-[3px] text-[8.5px] leading-none font-bold ${LANG[lang].className}`}>
              {LANG[lang].label}
            </span>
            {file}
            <Icon name="x" className="ml-2 size-3 text-[#8b90b8]" />
          </span>
        </div>

        <div className="flex">
          <div className="hidden w-[46px] flex-none flex-col items-center gap-[18px] border-r border-white/[.06] bg-[#171b33] py-4 text-[#6f75a3] sm:flex">
            {ACTIVITY.map((n, i) => (
              <Icon key={n} name={n} className={`size-[18px] ${i === 0 ? "text-[#c9cdf0]" : ""}`} />
            ))}
          </div>
          <div className="min-w-0 flex-1 py-3.5 font-mono text-[clamp(10.5px,1vw,13.5px)] leading-[1.85]">
            {path && (
              <p className="mb-1.5 truncate px-4 text-[0.88em] text-[#7d82ad]">
                {path.map((p, i) => (
                  <span key={p}>
                    {i > 0 && <span className="px-1.5 text-[#4f5579]">›</span>}
                    {p}
                  </span>
                ))}
              </p>
            )}
            {lines.map((line, i) => {
              const on = i + 1 === highlight;
              return (
                <div key={i} className={`flex pr-4 ${on ? "bg-[rgba(125,92,248,.16)] shadow-[inset_2px_0_0_#8b6bff]" : ""}`}>
                  <span className={`w-10 flex-none pr-3.5 text-right select-none ${on ? "text-[#c9cff0]" : "text-[#4f5579]"}`}>{i + 1}</span>
                  <code className="whitespace-pre">
                    <CodeLine src={line} />
                  </code>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {output && (
        <ul className="border-t border-white/[.07] bg-[#10132a] px-4 py-3 font-mono text-[clamp(10.5px,.95vw,12.5px)] leading-[1.7] text-[#b8bee0]">
          {output.map((o) => (
            <li key={o} className="flex gap-2.5">
              <Icon name="check" className="mt-[.3em] size-[1.1em] flex-none text-[#4ade80]" />
              {o}
            </li>
          ))}
        </ul>
      )}

      <div className="flex h-[26px] items-center justify-between gap-3 bg-[#3a17f0] px-3 text-[11px] font-medium text-white/90">
        <span aria-hidden="true" className="inline-flex items-center gap-1.5">
          <Icon name="git-branch" className="size-3" />
          main
        </span>
        {status}
      </div>
    </div>
  );
}

/* Round glossy badge with an icon (the "</>" button on the reference) */
export function GlossBadge({ icon, className = "" }: { icon: IconName; className?: string }) {
  return (
    <span aria-hidden="true" className={`k-gloss grid place-items-center rounded-full ${className}`}>
      <Icon name={icon} className="size-[40%]" />
    </span>
  );
}
