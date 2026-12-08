import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import ContactButtons from "@/components/ContactButtons";
import { Checklist, FeatureGrid } from "@/components/ServiceSections";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import { getDict } from "@/i18n";
import { localePath, type Locale } from "@/i18n/config";

export type ServiceId = "ai" | "mobile" | "react" | "webflow" | "hubspot";

/* Project type preselected in the form (option values from ContactModal) */
const FORM_TYPE: Record<ServiceId, string> = {
  ai: "AI agent or automation",
  mobile: "Mobile app",
  react: "React app",
  webflow: "Webflow site",
  hubspot: "HubSpot",
};

export const SERVICE_PATH: Record<ServiceId, string> = {
  ai: "/ai-development",
  mobile: "/mobile-app-development",
  react: "/react-development",
  webflow: "/webflow-development",
  hubspot: "/hubspot-development",
};

/* Links for the proof items, by title */
const PROOF_LINKS: Record<string, { href: string; external: boolean }> = {
  SimplyNode: { href: "https://www.simplynode.io/", external: true },
  SOAX: { href: "/blog/soax-case-study", external: false },
};

export default function ServiceView({ locale, id }: { locale: Locale; id: ServiceId }) {
  const t = getDict(locale);
  const s = t[id];
  const cta = t.chrome.cta;
  const url = `https://kodo.build${localePath(locale, SERVICE_PATH[id])}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.meta.title,
        description: s.meta.description,
        provider: { "@id": "https://kodo.build/#organization" },
        serviceType: id === "ai" ? "AI Development" : id === "mobile" ? "Mobile App Development" : "Web Development",
        areaServed: "Worldwide",
        inLanguage: locale,
        url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.chrome.breadcrumbs.home, item: `https://kodo.build${localePath(locale, "/")}` },
          { "@type": "ListItem", position: 2, name: s.crumb, item: url },
        ],
      },
    ],
  };

  return (
    <SiteShell locale={locale} chrome={t.chrome}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        crumbs={[{ label: s.crumb }]}
        crumbHome={{ label: t.chrome.breadcrumbs.home, href: localePath(locale, "/") }}
        crumbLabel={t.chrome.breadcrumbs.label}
        eyebrow={s.eyebrow}
        title={
          <>
            {s.title} {s.accent && <span className="k-text-accent">{s.accent}</span>}
          </>
        }
        lead={s.lead}
      >
        <ContactButtons t={cta} label={s.button} projectType={FORM_TYPE[id]} />
      </PageHero>
      <FeatureGrid title={s.featuresTitle} items={s.features} />
      <Checklist id="audience" title={s.audienceTitle} items={s.audience} />
      <Process title={s.processTitle} steps={s.steps} />
      {s.proof.length > 0 && (
        <section id="proof" aria-labelledby="proof-title" className="k-wrap pb-[clamp(120px,18vw,240px)]">
          <h2 id="proof-title" data-reveal="0" className="k-title mb-[clamp(40px,6vw,80px)] text-[clamp(34px,4.8vw,64px)]">
            {s.proofTitle}
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-[clamp(40px,5vw,72px)]">
            {s.proof.map((p, i) => {
              const link = PROOF_LINKS[p.title];
              return (
                <article key={p.title} data-reveal={i % 2} className="border-t border-line pt-6">
                  <h3 className="text-[clamp(24px,2.4vw,32px)] leading-[1.15] font-medium tracking-[-0.035em]">{p.title}</h3>
                  <p className="mt-4 text-[17px] leading-[1.6] text-pretty text-muted">{p.text}</p>
                  {link &&
                    (link.external ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="k-link mt-6 inline-block text-[16px] font-medium">
                        {link.href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")} ↗
                      </a>
                    ) : (
                      <Link href={link.href} className="k-link mt-6 inline-block text-[16px] font-medium">
                        {t.home.work.readStory} ↗
                      </Link>
                    ))}
                </article>
              );
            })}
          </div>
        </section>
      )}
      <FAQ title={t.chrome.faq.eyebrow} items={s.faq} />
      <Contact cta={cta} title={s.ctaTitle} text={s.ctaLead} />
    </SiteShell>
  );
}
