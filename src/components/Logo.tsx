type LogoProps = {
  className?: string;
  /** @deprecated kept for call-site compatibility; the mark is now text-only */
  iconSize?: number;
  textClassName?: string;
  /** @deprecated no image to prioritize anymore */
  priority?: boolean;
  dotClassName?: string;
};

/** Wordmark: lowercase "kodo" in the display face + a small square accent dot. */
export default function Logo({
  className = "",
  textClassName = "text-[1.4rem] md:text-[1.5rem] font-bold tracking-[-0.03em]",
  dotClassName = "bg-accent",
}: LogoProps) {
  return (
    <span
      className={`inline-flex items-end font-display lowercase text-foreground leading-none select-none ${textClassName} ${className}`.trim()}
      aria-label="Kodo"
    >
      kodo
      <span
        aria-hidden
        className={`inline-block ml-[0.16em] mb-[0.14em] rounded-[2px] ${dotClassName}`}
        style={{ width: "0.28em", height: "0.28em" }}
      />
    </span>
  );
}
