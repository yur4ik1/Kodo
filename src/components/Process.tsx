export type ProcessStep = { title: string; text: string };

/* Title on the left, numbered steps under a hairline on the right */
export default function Process({ id = "process", title, steps }: { id?: string; title: string; steps: ProcessStep[] }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="k-wrap scroll-mt-[84px] pb-[clamp(120px,18vw,240px)]">
      <div className="flex flex-wrap items-start gap-[clamp(40px,6vw,88px)]">
        <h2 id={`${id}-title`} data-reveal="0" className="k-title max-w-[440px] min-w-0 flex-[1_1_300px] text-[clamp(34px,4.8vw,64px)] min-[900px]:sticky min-[900px]:top-[110px]">
          {title}
        </h2>
        <ol className="min-w-0 flex-[1.3_1_420px] border-t border-line">
          {steps.map((p, i) => (
            <li key={p.title} data-reveal={i} className="grid grid-cols-[48px_minmax(0,1fr)] border-b border-line/12 py-[clamp(24px,3vw,34px)]">
              <span className="k-num pt-1.5">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <h3 className="text-[clamp(22px,2vw,28px)] leading-[1.2] font-medium tracking-[-0.03em]">{p.title}</h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-pretty text-muted">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
