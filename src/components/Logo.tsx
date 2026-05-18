import Image from "next/image";

type LogoProps = {
  className?: string;
  iconSize?: number;
  textClassName?: string;
  priority?: boolean;
};

/** Mark + wordmark — text uses site font instead of converted SVG paths */
export default function Logo({
  className = "",
  iconSize = 32,
  textClassName = "text-[1.28rem] md:text-[1.36rem] font-extrabold tracking-[-0.045em]",
  priority = false,
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`.trim()}>
      <Image
        src="/logo-only.svg"
        alt=""
        width={iconSize}
        height={iconSize}
        className="shrink-0"
        style={{ width: iconSize, height: iconSize }}
        priority={priority}
        aria-hidden
      />
      <span
        className={`font-sans text-foreground leading-none select-none ${textClassName}`.trim()}
        aria-hidden
      >
        Kodo
      </span>
    </span>
  );
}
