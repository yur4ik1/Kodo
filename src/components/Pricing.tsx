import type { ReactNode } from "react";
import Icon from "./Icon";
import ModalButton from "./ModalButton";
import SectionHead from "./SectionHead";

export type Plan = {
  name: string;
  price: string;
  time: string;
  type: string;
  budget: string;
  features: string[];
  popular?: boolean;
  /** "Custom" price: no "from", CTA becomes "Get a quote" */
  custom?: boolean;
};

const HOME_PLANS: Plan[] = [
  {
    name: "Landing page",
    price: "$500",
    time: "7-10 days",
    type: "Landing page",
    budget: "< $1,000",
    features: ["Up to 5 sections", "Mobile responsive", "Basic SEO setup", "1 round of revisions"],
  },
  {
    name: "Multi-page website",
    price: "$1,000",
    time: "2-3 weeks",
    popular: true,
    type: "Multi-page site",
    budget: "$1,000 - $3,000",
    features: ["Up to 10 pages", "CMS setup", "Animations & interactions", "2 rounds of revisions", "14 days post-launch support"],
  },
  {
    name: "HubSpot theme",
    price: "$800",
    time: "7-10 days",
    type: "HubSpot theme",
    budget: "$1,000 - $3,000",
    features: ["Custom theme from design handoff", "Reusable modules", "CMS setup", "1 round of revisions"],
  },
  {
    name: "React web app",
    price: "$3,000",
    time: "3-5 weeks",
    type: "React app",
    budget: "$3,000 - $8,000",
    features: ["Custom React / Next.js", "Auth, Stripe, Supabase", "Dashboard or SaaS interface", "2 rounds of revisions", "30 days post-launch support"],
  },
];

function PlanCard({ plan, index, page }: { plan: Plan; index: number; page?: string }) {
  const f = !!plan.popular;
  return (
    <div
      data-spot
      data-reveal={index}
      className={`flex flex-col px-6 pt-7 pb-6 ${
        f ? "k-card-ember border-[rgba(255,190,150,.32)] shadow-[0_40px_80px_-40px_rgba(255,106,43,.65)]" : "k-card"
      }`}
    >
      <div className="flex min-h-7 items-center justify-between gap-2.5">
        <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{plan.name}</h3>
        {f && (
          <span className="inline-flex h-[26px] items-center rounded-full bg-sun px-2.5 text-[11px] font-bold tracking-[.06em] text-ink uppercase">
            Popular
          </span>
        )}
      </div>
      <p className="mt-6 flex items-baseline gap-2">
        {!plan.custom && <span className={`text-[13px] ${f ? "text-[rgba(255,241,232,.84)]" : "text-muted"}`}>from</span>}
        <span className="text-[clamp(40px,4vw,50px)] leading-none font-semibold tracking-[-0.05em] tabular-nums">{plan.price}</span>
      </p>
      <p className={`mt-2.5 inline-flex items-center gap-2 text-[14px] ${f ? "text-[rgba(255,241,232,.84)]" : "text-muted"}`}>
        <Icon name="clock" className="size-[15px]" />
        {plan.time}
      </p>
      <ul className={`mt-6 flex flex-1 flex-col gap-3 border-t pt-[22px] ${f ? "border-haze/16" : "border-haze/8"}`}>
        {plan.features.map((feat) => (
          <li
            key={feat}
            className={`flex items-start gap-3 text-[14.5px] leading-[1.45] ${f ? "text-[rgba(255,245,238,.95)]" : "text-dim"}`}
          >
            <span
              aria-hidden="true"
              className={`grid size-5 flex-none place-items-center rounded-full ${f ? "bg-haze/18 text-white" : "bg-[rgba(255,130,70,.16)] text-peach"}`}
            >
              <Icon name="check" className="size-3" />
            </span>
            <span>{feat}</span>
          </li>
        ))}
      </ul>
      <ModalButton
        projectType={plan.type}
        budget={plan.budget}
        track={["click_pricing_cta", page ? { plan: plan.name, page } : { plan: plan.name }]}
        className={`mt-[26px] h-[50px] cursor-pointer rounded-full border text-[15px] font-semibold transition-[filter] duration-[180ms] ease-[ease] hover:brightness-[1.12] ${
          f ? "border-cream bg-cream text-ink" : "border-haze/16 bg-haze/6 text-cream"
        }`}
      >
        {plan.custom ? "Get a quote" : `Start for ${plan.price}`}
      </ModalButton>
    </div>
  );
}

/* Plan grid. Homepage plans by default; service pages pass their own. */
export default function Pricing({
  id = "pricing",
  title = "Simple, fixed pricing",
  lead = "No hidden fees, no surprises. These are starting points: send a short brief and we reply within 24 hours with a fixed scope and price.",
  plans = HOME_PLANS,
  note = "Each tier lists its revision rounds; anything extra is quoted separately. Need UI/UX or a turnkey scope? We quote design and build together.",
  page,
  gridClassName = "nav:grid-cols-4",
}: {
  id?: string;
  title?: ReactNode;
  lead?: ReactNode;
  plans?: Plan[];
  note?: ReactNode;
  /** analytics: which page the pricing sits on */
  page?: string;
  gridClassName?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto max-w-[1240px] scroll-mt-[84px] px-[clamp(16px,4vw,40px)] pt-[clamp(96px,12vw,160px)]"
    >
      <SectionHead id={`${id}-title`} eyebrow="Pricing" title={title} lead={lead} />
      <div
        className={`grid grid-cols-[repeat(auto-fit,minmax(min(100%,max(240px,calc(50%_-_8px))),1fr))] gap-4 ${gridClassName}`}
      >
        {plans.map((plan, i) => (
          <PlanCard key={plan.name} plan={plan} index={i} page={page} />
        ))}
      </div>
      {note && (
        <p data-reveal="0" className="mx-auto mt-7 max-w-[44rem] text-center text-[14px] leading-[1.6] text-pretty text-muted">
          {note}
        </p>
      )}
    </section>
  );
}
