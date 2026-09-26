import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import TrustChips from "@/components/TrustChips";
import { CaseGrid, Checklist, FeatureGrid, ServiceActions } from "@/components/ServiceSections";
import Process from "@/components/Process";
import Pricing, { type Plan } from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";

/* ─── data ─── */

const features = [
  {
    title: "SaaS interfaces",
    description:
      "Dashboards, admin panels, and customer-facing UIs-UX-led when you need it, or built to match your design system.",
  },
  {
    title: "Full-stack integrations",
    description:
      "Supabase, Stripe, OAuth, third-party APIs - we wire up the backend so everything just works.",
  },
  {
    title: "Clean, scalable code",
    description:
      "TypeScript, modular architecture, tested components - built for your team to maintain and extend.",
  },
];

const audience = [
  "SaaS founders building their first product",
  "Startups that need more than a website",
  "Teams migrating from legacy tech to modern stack",
];

const reactCaseStudies = [
  {
    title: "SOAX - 3× faster after migration",
    body:
      "We migrated SOAX's marketing site from a legacy stack to Next.js with Storyblok CMS. The result: 3× faster page loads, better SEO rankings, and a content workflow the marketing team actually enjoys using.",
    tags: ["Next.js", "Storyblok", "Performance"],
    href: "https://soax.com",
    cta: "Visit soax.com",
  },
  {
    title: "God of Prompt - built for product storytelling",
    body:
      "A React / Next.js marketing site with modular sections, fast performance, and polished interactions - structured for growth and easy iteration as the product evolved.",
    tags: ["React", "Next.js", "Performance"],
    href: "https://www.godofprompt.ai/",
    cta: "Visit godofprompt.ai",
  },
] as const;

const steps = [
  { title: "Discovery call", text: "We understand your product, users, and technical requirements." },
  { title: "Architecture & proposal", text: "You get a clear plan - tech stack, timeline, and milestones." },
  { title: "Sprint-based development", text: "We build in weekly sprints with demos and async updates." },
  { title: "Testing & iteration", text: "QA, performance testing, and your feedback baked into every cycle." },
  { title: "Launch & handoff", text: "Deployed, documented, and ready for your team to own." },
];

const plans: Plan[] = [
  {
    name: "React Web App",
    price: "$3,000",
    time: "3-5 weeks",
    features: [
      "Custom React / Next.js",
      "Auth, Stripe, Supabase",
      "Dashboard or SaaS interface",
      "2 rounds of revisions",
      "30 days post-launch support",
    ],
    type: "React app",
    budget: "$3,000 - $8,000",
  },
  {
    name: "Custom project",
    price: "Custom",
    time: "Timeline varies",
    features: [
      "Complex integrations",
      "Multi-tenant architecture",
      "Migration from legacy stack",
      "Dedicated project lead",
      "Ongoing support available",
    ],
    type: "Custom project",
    budget: "$8,000+",
    custom: true,
  },
];

const faqs = [
  {
    q: "Do you design the product UI or only build it?",
    a: "Both. We can lead UX/UI for dashboards and marketing surfaces, or build strictly from your components and design system. Roles and deliverables are defined in the proposal.",
  },
  {
    q: "What tech stack do you use?",
    a: "React and Next.js with TypeScript. For backends we typically use Supabase or custom Node.js APIs. Payments go through Stripe. We pick the best tools for your project - no unnecessary complexity.",
  },
  {
    q: "Can you migrate our existing app?",
    a: "Yes. We’ve migrated apps from WordPress, legacy PHP, and older React codebases to modern Next.js. We audit your current setup, plan the migration path, and execute without downtime.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Absolutely. We offer monthly retainer plans for bug fixes, new features, and performance improvements. Most clients stay with us after launch.",
  },
];

/* ─── page ─── */

export default function ReactDevelopmentPage() {
  return (
    <SiteShell exitIntent>
      <PageHero
        crumbs={[{ label: "React Development" }]}
        eyebrow="React development"
        title={
          <>
            Custom React apps. <span className="k-text-fire">Built to scale.</span>
          </>
        }
        lead="We build React and Next.js web apps for startups and SaaS - from MVP to production, with clean code, real integrations, and fast delivery."
      >
        <ServiceActions track="react_hero" />
        <TrustChips items={["3-5 weeks delivery", "React / Next.js", "Supabase", "Stripe", "OAuth", "TypeScript"]} />
      </PageHero>
      <FeatureGrid title="Production-ready from day one" items={features} />
      <Checklist id="audience" eyebrow="Who is this for" title="Built for teams that need real software" items={audience} />
      <CaseGrid title="Results that speak for themselves" items={reactCaseStudies} />
      <Process
        title="Structured sprints. Real progress."
        lead="We work in focused cycles - you see real output every week."
        note={null}
        steps={steps}
        section="react_process"
      />
      <Pricing
        title="Transparent pricing"
        lead={null}
        plans={plans}
        note={null}
        page="react"
        gridClassName="mx-auto max-w-[860px]"
      />
      <FAQ title="Questions? Answers." lead={null} items={faqs} section="react_faq" />
      <Contact
        eyebrow="Get started"
        title="Ready to build your React app?"
        lead="From $3,000. First response within 24 hours. No calls required."
        section="react_bottom_cta"
      />
    </SiteShell>
  );
}
