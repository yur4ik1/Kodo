const CLIENTS = ["SimplyNode", "SOAX", "God of Prompt", "Prompt Copilot", "Ninjable", "TIA", "Revol"];

/* "Shipped for" marquee — three copies loop at -33.333% (see .k-marquee) */
export default function Clients() {
  return (
    <section aria-labelledby="clients-title" className="flex flex-col items-center gap-5 pt-[clamp(36px,5vw,56px)]">
      <h2 id="clients-title" className="px-4 text-center text-[13px] font-medium tracking-[.08em] text-subtle uppercase">
        Shipped for
      </h2>
      <ul className="sr-only">
        {CLIENTS.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        className="w-full overflow-hidden mask-[linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
      >
        <div className="k-marquee flex w-max">
          {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((c, i) => (
            <span
              key={i}
              className="flex items-center gap-[clamp(24px,3.4vw,48px)] pr-[clamp(24px,3.4vw,48px)] text-[clamp(22px,2.8vw,34px)] font-semibold tracking-[-0.035em] whitespace-nowrap text-subtle"
            >
              {c}
              <span className="size-[.22em] rounded-[2px] bg-flame" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
