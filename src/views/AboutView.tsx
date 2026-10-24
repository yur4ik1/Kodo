import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import { StudioFigure } from "@/components/Studio";
import { CaseFeature } from "@/components/ServiceSections";
import Contact from "@/components/Contact";
import Icon, { type IconName } from "@/components/Icon";
import { getDict } from "@/i18n";
import { localePath, type Locale } from "@/i18n/config";
import { CONTACT } from "@/lib/site";

/* Icons for dict.about.principles (same order) */
const PRINCIPLE_ICONS: IconName[] = ["shield-check", "gauge", "message-square-text", "life-buoy"];

const STACK = ["TypeScript", "React", "Next.js", "Node.js", "NestJS", "Angular", "Webflow", "HubSpot"];

export default function AboutView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const a = t.about;
  const home = localePath(locale, "/");
  const url = `https://kodo.build${localePath(locale, "/about")}`;
  /* The founder entity itself lives in the root layout graph (#founder) */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    name: a.meta.title,
    inLanguage: locale,
    mainEntity: { "@id": "https://kodo.build/#founder" },
    about: { "@id": "https://kodo.build/#organization" },
  };

  return (
    <SiteShell locale={locale} chrome={t.chrome}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        crumbs={[{ label: a.crumb }]}
        crumbHome={{ label: t.chrome.breadcrumbs.home, href: home }}
        crumbLabel={t.chrome.breadcrumbs.label}
        eyebrow={a.eyebrow}
        title={a.title}
        lead={a.lead}
      />

      <section
        id="studio"
        aria-labelledby="studio-title"
        className="mx-auto max-w-[1200px] scroll-mt-[84px] px-[clamp(16px,4vw,40px)] pt-[clamp(96px,12vw,160px)]"
      >
        <div className="flex flex-wrap items-center gap-[clamp(48px,7vw,104px)]">
          <StudioFigure t={t.home.studio.figure} />
          <div className="min-w-0 flex-[1_1_400px]">
            <span data-reveal="0" className="k-eyebrow">
              {a.studioEyebrow}
            </span>
            <h2 id="studio-title" data-reveal="1" className="k-title mt-5 text-[clamp(32px,4.6vw,56px)]">
              {a.studioTitle}
            </h2>
            <p data-reveal="2" className="k-lead mt-5 max-w-[36rem] text-lead">
              {a.studioText}
            </p>
            <ul data-reveal="3" aria-label={a.stackLabel} className="mt-6 flex flex-wrap gap-1.5">
              {STACK.map((s) => (
                <li key={s} className="k-chip">
                  <span aria-hidden="true" className="size-[5px] rounded-[1.5px] bg-accent" />
                  {s}
                </li>
              ))}
            </ul>
            <a
              data-reveal="3"
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-accent-ink transition-colors duration-[180ms] ease-[ease] hover:text-fg"
            >
              {a.linkedin}
              <Icon name="arrow-up-right" className="size-[15px]" />
            </a>
          </div>
        </div>
      </section>

      <section
        id="principles"
        aria-labelledby="principles-title"
        className="mx-auto max-w-[1200px] scroll-mt-[84px] px-[clamp(16px,4vw,40px)] pt-[clamp(96px,12vw,160px)]"
      >
        <SectionHead id="principles-title" eyebrow={a.principlesEyebrow} title={a.principlesTitle} />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] gap-4">
          {a.principles.map((p, i) => (
            <div key={p.title} data-spot data-reveal={i % 2} className="k-card flex gap-[18px] p-7">
              <span aria-hidden="true" className="k-tile size-[46px] rounded-2xl">
                <Icon name={PRINCIPLE_ICONS[i]} className="size-[22px]" />
              </span>
              <div className="min-w-0">
                <h3 className="text-[clamp(18px,1.6vw,21px)] leading-[1.25] font-semibold tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-1.5 text-[15px] leading-[1.55] text-pretty text-muted">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CaseFeature id="proof" badge={a.proof.badge} title={a.proof.title} href={`${home}#case-simplynode`} cta={a.proof.cta} />

      <div className="pt-[clamp(96px,12vw,160px)]">
        <Contact t={t.home.contact} section="about_cta" />
      </div>
    </SiteShell>
  );
}
