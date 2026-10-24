import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import ServiceArt from "@/components/ServiceArt";
import TrustChips from "@/components/TrustChips";
import { CaseFeature, CaseGrid, Checklist, FeatureGrid, ServiceActions } from "@/components/ServiceSections";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import { getDict } from "@/i18n";
import { localePath, type Locale } from "@/i18n/config";

export type ServiceId = "webflow" | "react" | "hubspot";

export const SERVICE_PATH: Record<ServiceId, string> = {
  webflow: "/webflow-development",
  react: "/react-development",
  hubspot: "/hubspot-development",
};

/* Links for dict.react.cases (same order) */
const REACT_CASE_LINKS = ["https://www.simplynode.io/"];

export default function ServiceView({ locale, id }: { locale: Locale; id: ServiceId }) {
  const t = getDict(locale);
  const s = t[id];
  const url = `https://kodo.build${localePath(locale, SERVICE_PATH[id])}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.meta.title,
        description: s.meta.description,
        provider: { "@id": "https://kodo.build/#organization" },
        serviceType: "Web Development",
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
    <SiteShell locale={locale} chrome={t.chrome} exitIntent>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        crumbs={[{ label: s.crumb }]}
        crumbHome={{ label: t.chrome.breadcrumbs.home, href: localePath(locale, "/") }}
        crumbLabel={t.chrome.breadcrumbs.label}
        eyebrow={s.eyebrow}
        title={
          <>
            {s.title} <span className="k-text-accent">{s.accent}</span>
          </>
        }
        lead={s.lead}
        art={<ServiceArt id={id} />}
      >
        <ServiceActions track={`${id}_hero`} t={t.service} className="justify-start" />
        <TrustChips items={s.trust} className="justify-start" />
      </PageHero>
      <FeatureGrid eyebrow={t.service.featuresEyebrow} title={s.featuresTitle} items={s.features} />
      <Checklist id="audience" eyebrow={t.service.audienceEyebrow} title={s.audienceTitle} items={s.audience} />
      {id === "hubspot" && (
        <Checklist id="build" eyebrow={t.hubspot.buildEyebrow} title={t.hubspot.buildTitle} items={t.hubspot.build} columns={2} />
      )}
      {id === "react" && (
        <CaseGrid
          eyebrow={t.react.casesEyebrow}
          title={t.react.casesTitle}
          items={t.react.cases.map((c, i) => ({ ...c, href: REACT_CASE_LINKS[i] }))}
        />
      )}
      <Process
        eyebrow={t.service.processEyebrow}
        title={s.processTitle}
        lead={s.processLead}
        steps={s.steps}
        cta={t.service.start}
        section={`${id}_process`}
      />
      {id === "hubspot" && (
        <CaseFeature
          badge={t.hubspot.case.badge}
          title={t.hubspot.case.title}
          body={t.hubspot.case.body}
          tags={t.hubspot.case.tags}
          href="/blog/soax-case-study"
          cta={t.hubspot.case.cta}
        />
      )}
      <FAQ title={t.service.faqTitle} items={s.faq} section={`${id}_faq`} />
      <Contact
        t={t.home.contact}
        eyebrow={t.service.ctaEyebrow}
        title={s.ctaTitle}
        lead={s.ctaLead}
        section={`${id}_bottom_cta`}
      />
    </SiteShell>
  );
}
