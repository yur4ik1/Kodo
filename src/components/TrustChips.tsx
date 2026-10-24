/* Small white tags with an indigo dot — "No hidden fees", "24h first reply"… */
export default function TrustChips({ items, className = "justify-center" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((t) => (
        <li
          key={t}
          className="inline-flex h-9 items-center gap-2 rounded-[11px] border border-line/7 bg-card px-3.5 text-[13.5px] font-medium text-dim shadow-[0_2px_8px_-2px_rgba(16,20,40,.08)]"
        >
          <span aria-hidden="true" className="size-1.5 rounded-[2px] bg-accent" />
          {t}
        </li>
      ))}
    </ul>
  );
}
