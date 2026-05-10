import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import ContactModal from "@/components/ContactModal";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Kodo: senior-led Webflow, HubSpot, and Next.js studio. How we scope work, async delivery, and the SOAX performance case study with measurable results.",
};

const principles = [
  {
    title: "Scope you can trust",
    body: "Every engagement starts with a written plan: what we build, what success looks like, and how many revision rounds you get. No mystery line items.",
  },
  {
    title: "Speed without corner-cutting",
    body: "We optimize for fast launches and Core Web Vitals - performance, accessibility, and maintainable code are part of the default, not upsells.",
  },
  {
    title: "Async-first, always clear",
    body: "We work in writing so decisions are documented. First substantive reply within 24 hours on business days for new inquiries.",
  },
  {
    title: "After launch",
    body: "Packages include post-launch support windows where listed. Need a longer partnership? We do retainers when it makes sense for both sides.",
  },
];

export default function AboutPage() {
  return (
    <>
      <CustomCursor />
      <ContactModal />
      <SmoothScroll>
        <Header />
        <main className="pt-24 pb-20 md:pt-28 md:pb-28">
          <div className="mx-auto max-w-3xl px-6">
            <Breadcrumbs items={[{ label: "About" }]} />
            <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-3 mt-8">Kodo</p>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-[1.1] mb-6 text-balance">
              Built for teams who want a site that performs - not a six-month deck.
            </h1>
            <p className="text-lg text-muted leading-relaxed text-pretty mb-10">
              We are a senior-led studio for UI/UX and engineering on Webflow, HubSpot, and React / Next.js. Engagements can
              be full turnkey (brief to launch) or implementation-only when your design is approved - you work directly with
              people who ship, with scope fixed before kickoff.
            </p>

            <div className="rounded-2xl border border-border bg-card p-6 md:p-8 mb-14">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-2">Who you work with</p>
              <p className="text-foreground font-semibold text-lg mb-2">Yurii Kachan - lead</p>
              <p className="text-muted text-sm leading-relaxed text-pretty mb-4">
                Small by design: you talk to the same person from brief through launch. No pitch deck team that disappears after the sale.
              </p>
              <a
                href="https://www.linkedin.com/in/yurii-kachan-37919a224/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent text-sm font-semibold hover:underline inline-flex items-center gap-1.5"
              >
                LinkedIn (verify before you hire)
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
            <h2 className="text-xl font-bold tracking-tight mb-6">How we work</h2>
            <ul className="space-y-8 mb-14">
              {principles.map((p) => (
                <li key={p.title}>
                  <h3 className="font-semibold text-foreground mb-2">{p.title}</h3>
                  <p className="text-muted leading-relaxed text-pretty">{p.body}</p>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <p className="text-sm text-muted mb-4">Proof of delivery</p>
              <Link
                href="/blog/soax-case-study"
                className="text-accent font-semibold hover:underline inline-flex items-center gap-2"
              >
                SOAX: HubSpot → Next.js case study
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                </svg>
              </Link>
            </div>

            <p className="mt-12 text-center">
              <Link href="/#contact" className="inline-flex items-center justify-center h-12 px-8 rounded-full btn--gold text-sm font-semibold">
                Start a project
              </Link>
            </p>
          </div>
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
