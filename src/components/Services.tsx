"use client";

import { useCallback, useRef } from "react";
import gsap from "gsap";
import { useReveal } from "@/hooks/useReveal";
import { trackEvent } from "@/lib/analytics";

const WebflowIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
    <path d="m24 4.515-7.658 14.97H9.149l3.205-6.204h-.144C9.566 16.713 5.621 18.973 0 19.485v-6.118s3.596-.213 5.71-2.435H0V4.515h6.417v5.278l.144-.001 2.622-5.277h4.854v5.244h.144l2.72-5.244H24Z" />
  </svg>
);

const ReactIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
    <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38a2.167 2.167 0 0 0-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44a23.3 23.3 0 0 0-3.107-.534 23.9 23.9 0 0 0-2.035-2.447c1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87a22.2 22.2 0 0 1-2.21.098c-.74 0-1.477-.035-2.202-.093a24.2 24.2 0 0 1-1.183-1.86c-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868A22.2 22.2 0 0 1 12 8.1zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493a22.1 22.1 0 0 0-1.1-2.98c.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295a.764.764 0 0 1-.553-.132c-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" />
  </svg>
);

const SupportIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75a4.5 4.5 0 0 1-4.884 4.484c-1.076-.091-2.264.071-2.95.904l-7.152 8.684a2.548 2.548 0 1 1-3.586-3.586l8.684-7.152c.833-.686.995-1.874.904-2.95a4.5 4.5 0 0 1 6.336-4.486l-3.276 3.276a3.004 3.004 0 0 0 2.25 2.25l3.276-3.276c.256.565.398 1.192.398 1.852z" />
  </svg>
);

const HubSpotIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z" />
  </svg>
);

const DesignIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42" />
  </svg>
);

const services = [
  {
    label: "For fast launch",
    title: "Webflow Websites",
    description: "Marketing sites with optional UI/UX-or pixel-perfect build from your handoff. Weeks, not months.",
    tags: ["Fast and responsive", "Easy to manage", "Built for conversions"],
    icon: <WebflowIcon />,
    iconBg: "bg-gradient-to-br from-blue-500 to-indigo-600",
  },
  {
    label: "For scale",
    title: "Custom React Apps",
    description: "When your product needs more than a simple website.",
    tags: ["Scalable architecture", "Integrations & logic", "Built for long-term growth"],
    icon: <ReactIcon />,
    iconBg: "bg-gradient-to-br from-cyan-400 to-sky-600",
  },
  {
    label: "Ongoing support",
    title: "Maintenance & Retainer",
    description: "We keep your product running - so you don't worry about it.",
    tags: ["Updates & improvements", "Performance optimization", "Long-term support"],
    icon: <SupportIcon />,
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
  },
  {
    label: "HubSpot Development",
    title: "HubSpot Themes & Modules",
    description: "Custom HubSpot themes and modules - design + build together, or implementation from approved files. Fully integrated with HubSpot CMS.",
    tags: ["Custom themes", "Custom modules", "HubSpot CMS"],
    icon: <HubSpotIcon />,
    iconBg: "bg-gradient-to-br from-orange-400 to-orange-600",
  },
  {
    label: "Turnkey",
    title: "Design & Development",
    description: "End-to-end: discovery, UI/UX, build, and launch - or dev-only when your design is already signed off.",
    tags: ["UI/UX Design", "Webflow or React", "Ready to launch"],
    icon: <DesignIcon />,
    iconBg: "bg-gradient-to-br from-orange-400 to-orange-700",
  },
];

type Service = (typeof services)[number];

function ServiceCard({ s }: { s: Service }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !glowRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.opacity = "1";
    glowRef.current.style.background = `radial-gradient(300px circle at ${x}px ${y}px, var(--color-accent), transparent 70%)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (glowRef.current) glowRef.current.style.opacity = "0";
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="service-card accent-surface-card pricing-card p-8 cursor-default flex flex-col"
    >
      <div className="accent-surface-card__wash" aria-hidden />
      <div
        ref={glowRef}
        className="pricing-glow-layer absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 pointer-events-none"
        style={{ opacity: 0 }}
      />
      <div className="relative z-[1] flex flex-col flex-1 min-h-0">
        <div className={`w-12 h-12 rounded-xl ${s.iconBg} text-white flex items-center justify-center mb-6`}>
          {s.icon}
        </div>
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-orange-700 dark:text-orange-300 mb-2">
          <span className="w-5 h-px bg-orange-500/80 shrink-0" />
          {s.label}
        </p>
        <h3 className="text-xl font-bold mb-2 tracking-tight">{s.title}</h3>
        <p className="text-sm text-muted mb-6 text-pretty leading-relaxed">{s.description}</p>
        <div className="flex flex-wrap gap-2 mb-6">
          {s.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 rounded-full border border-border/60 bg-background/60 dark:bg-black/25 text-foreground/75 text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            trackEvent("click_service_estimate", { service: s.title });
            window.dispatchEvent(new CustomEvent("openContactModal", { detail: { mode: "project" } }));
          }}
          className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent/80 transition-colors cursor-pointer group/btn"
        >
          Get a scoped quote
          <svg className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function Services() {
  const onReveal = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelectorAll(".service-label, .service-heading"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" }
    );
    gsap.fromTo(
      el.querySelectorAll(".service-card"),
      { y: 50, opacity: 0, rotateX: 8 },
      { y: 0, opacity: 1, rotateX: 0, duration: 0.8, stagger: 0.15, ease: "power3.out", delay: 0.15 }
    );
  }, []);

  const ref = useReveal(onReveal, 0.08);

  return (
    <section ref={ref} id="services" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <p className="service-label inline-flex items-center gap-2 text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            <span className="w-5 h-px bg-accent" />
            What we do
          </p>
          <h2 className="service-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] mb-4 text-balance">
            Systems you can run without us
          </h2>
          <p className="service-heading text-muted text-base max-w-2xl leading-relaxed">
            Marketing sites, HubSpot themes, React products - scoped in writing, then shipped with performance and CMS ergonomics baked in.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" style={{ perspective: "1200px" }}>
          {services.slice(0, 3).map((s) => (
            <ServiceCard key={s.title} s={s} />
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-5 mt-5 lg:max-w-[calc(66.666%+0.625rem)] lg:mx-auto" style={{ perspective: "1200px" }}>
          {services.slice(3).map((s) => (
            <ServiceCard key={s.title} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
