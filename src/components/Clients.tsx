const CLIENTS = ["Nject", "SimplyNode", "SOAX", "Natural Links", "Ninjable", "TIA"];

/* "Worked with" — client names as text, three copies loop at -33.333% (see .k-marquee) */
export default function Clients({ title }: { title: string }) {
  return (
    <section aria-labelledby="clients-title" className="pb-[clamp(120px,16vw,220px)]">
      <h2 id="clients-title" className="k-wrap k-eyebrow block">
        {title}
      </h2>
      <ul className="sr-only">
        {CLIENTS.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <div aria-hidden="true" className="mt-5 w-full overflow-hidden border-y border-line/12 py-6 mask-[linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="k-marquee flex w-max">
          {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((c, i) => (
            <span key={i} className="pr-[clamp(40px,6vw,96px)] text-[clamp(24px,3vw,40px)] font-medium tracking-[-0.035em] whitespace-nowrap text-muted">
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
