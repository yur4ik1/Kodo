/* Small glass pills with an ember dot — "No hidden fees", "24h first reply"… */
export default function TrustChips({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap justify-center gap-2 ${className}`}>
      {items.map((t) => (
        <li
          key={t}
          className="inline-flex h-9 items-center gap-2 rounded-full border border-haze/10 bg-canvas/60 px-3.5 text-[13.5px] font-medium text-dim"
        >
          <span aria-hidden="true" className="size-1.5 rounded-[2px] bg-ember" />
          {t}
        </li>
      ))}
    </ul>
  );
}
