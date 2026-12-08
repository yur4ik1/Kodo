type LogoProps = {
  className?: string;
};

/* Wordmark: lowercase "kodo" + a small violet square. Size via text-* classes. */
export default function Logo({ className = "text-[24px]" }: LogoProps) {
  return (
    <span className={`inline-flex items-end leading-none font-medium tracking-[-0.035em] select-none ${className}`}>
      kodo
      <span aria-hidden className="mb-[.14em] ml-[.16em] inline-block size-[.28em] rounded-[2px] bg-accent" />
    </span>
  );
}
