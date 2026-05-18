import type { ReactNode } from "react";

type AccentSurfaceProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
};

/** Featured case study shell - accent border, wash, card surface */
export default function AccentSurface({
  children,
  className = "",
  innerClassName = "",
}: AccentSurfaceProps) {
  return (
    <div className={`accent-surface-card p-8 md:p-10 lg:p-12 ${className}`.trim()}>
      <div className="accent-surface-card__wash" aria-hidden />
      <div className={`relative z-[1] ${innerClassName}`.trim()}>{children}</div>
    </div>
  );
}
