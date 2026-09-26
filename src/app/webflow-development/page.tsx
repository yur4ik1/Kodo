import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import TrustChips from "@/components/TrustChips";
import { Checklist, FeatureGrid, ServiceActions } from "@/components/ServiceSections";
import Process from "@/components/Process";
import Pricing, { type Plan } from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";

/* ─── data ─── */

const features = [
  {
    title: "UI in Webflow",
    description:
      "Pixel-perfect implementation from Figma or other handoffs-or we design screens and ship the full site when you need turnkey delivery.",
  },
  {
    title: "CMS & interactions",
    description:
      "Blog, portfolio, dynamic pages - we set up CMS so your team can manage content without touching code.",
  },
  {
    title: "Fast turnaround",
    description:
      "Landing page in 7 days. Multi-page site in 2 weeks. We always agree on a deadline upfront.",
  },
];

const audience = [
  "Startups launching a marketing site",
  "SaaS companies redesigning their homepage",
  "Teams with an approved design file ready to build",
  "Founders who want UI/UX and Webflow delivery in one fixed scope",
];

const steps = [
  { title: "Brief or design handoff", text: "Share goals, references, or finalized Figma-we align on scope, sitemap, and CMS needs before build." },
  { title: "We review and send a proposal in 24h", text: "Clear scope, timeline, and price - no guesswork." },
  { title: "Development starts - daily async updates", text: "You see progress every day via Notion and Loom." },
  { title: "You review and request changes", text: "We iterate until everything is exactly right." },
  { title: "We launch", text: "Your site goes live - fast, responsive, and SEO-ready." },
];

const plans: Plan[] = [
  {
    name: "Landing page",
    price: "$500",
    time: "7-10 days",
    features: ["Up to 5 sections", "Mobile responsive", "Basic SEO setup", "1 round of revisions"],
    type: "Landing page",
    budget: "< $1,000",
  },
  {
    name: "Multi-page site",
    price: "$1,000",
    time: "2-3 weeks",
    features: ["Up to 10 pages", "CMS setup", "Animations & interactions", "2 rounds of revisions", "14 days post-launch support"],
    type: "Multi-page site",
    budget: "$1,000 - $3,000",
  },
];

const faqs = [
  {
    q: "Do I need a finished design file to start?",
    a: "No. We often build from approved Figma files, but we also run turnkey projects where we handle UI/UX before development. Everything-deliverables, rounds, timeline-is agreed in writing first.",
  },
  {
    q: "Can you work with my existing Webflow site?",
    a: "Yes - we can extend, redesign, or optimize existing Webflow projects. We’ll review your current setup and propose the best path forward.",
  },
  {
    q: "Do you set up the CMS?",
    a: "Absolutely. We set up collections, templates, and a content workflow your team can manage without code.",
  },
];

/* ─── page ─── */

export default function WebflowDevelopmentPage() {
  return (
    <SiteShell exitIntent>
      <PageHero
        crumbs={[{ label: "Webflow Development" }]}
        eyebrow="Webflow development"
        title={
          <>
            Pixel-perfect Webflow sites. <span className="k-text-fire">Launched in weeks.</span>
          </>
        }
        lead="Fast, responsive Webflow sites-CMS, motion, and clean structure. Bring Figma or another handoff, or hire us for UI/UX plus build in one roadmap."
      >
        <ServiceActions track="webflow_hero" />
        <TrustChips items={["7-14 days delivery", "Handoff or turnkey UX", "CMS setup", "Animations", "SEO-ready"]} />
      </PageHero>
      <FeatureGrid title="Everything you need to launch" items={features} />
      <Checklist id="audience" eyebrow="Who is this for" title="Built for teams that move fast" items={audience} />
      <Process
        title="From approved UI to live Webflow-fast"
        lead="A clear, efficient process - you always know what's happening."
        note={null}
        steps={steps}
        section="webflow_process"
      />
      <Pricing
        title="Transparent pricing"
        lead={null}
        plans={plans}
        note={null}
        page="webflow"
        gridClassName="mx-auto max-w-[860px]"
      />
      <FAQ title="Questions? Answers." lead={null} items={faqs} section="webflow_faq" />
      <Contact
        eyebrow="Get started"
        title="Ready to launch your Webflow site?"
        lead="From $500. First response within 24 hours. No calls required."
        section="webflow_bottom_cta"
      />
    </SiteShell>
  );
}
