import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import TrustChips from "@/components/TrustChips";
import { CaseFeature, Checklist, FeatureGrid, ServiceActions } from "@/components/ServiceSections";
import Process from "@/components/Process";
import Pricing, { type Plan } from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";

/* ─── data ─── */

const features = [
  {
    title: "Custom HubSpot themes",
    description:
      "Themes from approved design files-or we pair UX/UI with HubSpot implementation when you need the full package.",
  },
  {
    title: "Custom modules",
    description:
      "Need specific functionality? We build custom HubSpot modules - pricing tables, interactive tools, dynamic content, anything you need.",
  },
  {
    title: "Full-service delivery",
    description:
      "From signed-off UI to live HubSpot: implementation, custom modules, and CMS setup-async updates the whole way.",
  },
];

const audience = [
  "Marketing teams that need custom HubSpot templates",
  "Companies migrating to HubSpot CMS",
  "Businesses that need custom modules with specific functionality",
  "Agencies looking for a HubSpot development partner",
];

const buildItems = [
  "Themes from design handoff or turnkey UX",
  "Landing page templates",
  "Blog and resource center templates",
  "Custom pricing modules",
  "Interactive product demos",
  "Dynamic content modules",
  "Form and conversion modules",
  "Navigation and header modules",
  "Footer modules",
  "Any custom functionality you need",
];

const steps = [
  { title: "Brief, references, or design handoff", text: "Share goals, brand references, or finalized files-we define templates, modules, and CMS behavior before build." },
  { title: "We review and send a proposal in 24h", text: "Clear scope, timeline, and price - no guesswork." },
  { title: "We build the theme or module", text: "Development with regular async updates so you always know what's happening." },
  { title: "You test in HubSpot sandbox", text: "Review everything in your own HubSpot environment before going live." },
  { title: "We launch and hand off with documentation", text: "Your team gets full documentation so they can manage everything independently." },
];

const plans: Plan[] = [
  {
    name: "Custom module",
    price: "$500",
    time: "3-5 days",
    features: ["Any functionality", "Responsive", "Editable fields", "Documentation"],
    type: "HubSpot custom module",
    budget: "< $1,000",
  },
  {
    name: "Landing page template",
    price: "$800",
    time: "7-10 days",
    features: ["From approved design", "Mobile responsive", "Editable modules", "1 round of revisions"],
    type: "HubSpot theme",
    budget: "$1,000 - $3,000",
  },
  {
    name: "Full HubSpot theme",
    price: "$2,000",
    time: "3-4 weeks",
    features: ["Multiple page templates", "Custom modules", "Blog templates", "CMS setup", "Full documentation"],
    type: "HubSpot theme",
    budget: "$1,000 - $3,000",
    popular: true,
  },
];

const faqs = [
  {
    q: "Do you only build from Figma?",
    a: "No. We frequently implement from Figma or other specs, and we also run turnkey engagements where we shape UX/UI before HubSpot development. The proposal always states what is design versus dev.",
  },
  {
    q: "Can you match complex layouts in HubSpot?",
    a: "Yes-custom themes and modules support sophisticated marketing layouts. Share your handoff or references and we’ll confirm feasibility in the proposal.",
  },
  {
    q: "Can you build custom functionality in HubSpot?",
    a: "Yes. We build custom modules with any functionality-interactive tools, dynamic content, custom forms, pricing calculators, and more.",
  },
  {
    q: "Do you work with existing HubSpot sites?",
    a: "Yes. We can add new modules to your existing HubSpot site or rebuild the entire theme from scratch.",
  },
  {
    q: "How long does a HubSpot theme take?",
    a: "A single landing page template: 7-10 days. Full theme with multiple templates: 3-4 weeks. Individual custom module: 3-5 days.",
  },
];

/* ─── page ─── */

export default function HubSpotDevelopmentPage() {
  return (
    <SiteShell exitIntent>
      <PageHero
        crumbs={[{ label: "HubSpot Development" }]}
        eyebrow="HubSpot development"
        title={
          <>
            Custom HubSpot themes and modules. <span className="k-text-fire">Built to your exact design.</span>
          </>
        }
        lead="HubSpot themes and modules from approved UI-or turnkey UX plus implementation. Your marketing team gets editable, on-brand templates without fighting the CMS."
      >
        <ServiceActions track="hubspot_hero" />
        <TrustChips items={["Custom themes", "Custom modules", "Any functionality", "Handoff or turnkey UX", "HubSpot CMS"]} />
      </PageHero>
      <FeatureGrid title="Everything you need to launch" items={features} />
      <Checklist id="audience" eyebrow="Who is this for" title="Built for teams that move fast" items={audience} />
      <Checklist id="build" eyebrow="What we build" title="From templates to custom tools" items={buildItems} columns={2} />
      <Process
        title="From signed-off UI to live HubSpot"
        lead="A clear, efficient process - you always know what's happening."
        note={null}
        steps={steps}
        section="hubspot_process"
      />
      <CaseFeature
        title="SOAX - migrated from HubSpot to Next.js"
        body="We know HubSpot inside and out - we've both built on it and migrated away from it when clients needed more flexibility. This gives us a unique perspective on when HubSpot is the right tool and when it's not."
        tags={["Next.js", "HubSpot", "Migration"]}
        href="/blog/soax-case-study"
        cta="Read the case study"
      />
      <Pricing
        title="Transparent pricing"
        lead={null}
        plans={plans}
        note={null}
        page="hubspot"
        gridClassName="nav:grid-cols-3"
      />
      <FAQ title="Questions? Answers." lead={null} items={faqs} section="hubspot_faq" />
      <Contact
        eyebrow="Get started"
        title="Need a custom HubSpot theme or module?"
        lead="Tell us what you need - we'll get back within 24 hours. From $500."
        section="hubspot_bottom_cta"
      />
    </SiteShell>
  );
}
