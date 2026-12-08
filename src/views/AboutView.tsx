import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import { StudioFigure } from "@/components/Studio";
import Contact from "@/components/Contact";
import { getDict } from "@/i18n";
import { localePath, type Locale } from "@/i18n/config";

const section = "k-wrap pb-[clamp(120px,18vw,240px)]";
const h2 = "k-title mb-[clamp(36px,5vw,64px)] text-[clamp(34px,4.8vw,64px)]";

export default function AboutView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const a = t.about;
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
        crumbHome={{ label: t.chrome.breadcrumbs.home, href: localePath(locale, "/") }}
        crumbLabel={t.chrome.breadcrumbs.label}
        title={a.title}
        lead={a.lead}
      />

      <section aria-labelledby="story-title" className={section}>
        <div className="flex flex-wrap items-start gap-[clamp(48px,7vw,112px)]">
          <StudioFigure alt={t.home.about.photoAlt} />
          <div className="min-w-0 flex-[1_1_420px]">
            <h2 id="story-title" data-reveal="0" className={h2}>
              {a.storyTitle}
            </h2>
            {a.story.map((p, i) => (
              <p key={i} data-reveal={i + 1} className="mt-6 max-w-[38rem] text-[clamp(19px,1.8vw,24px)] leading-[1.45] tracking-[-0.01em] text-pretty first-of-type:mt-0">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="exp-title" className={section}>
        <h2 id="exp-title" data-reveal="0" className={h2}>
          {a.expTitle}
        </h2>
        <table className="w-full border-collapse text-left text-[16px]">
          <thead>
            <tr className="border-b border-line text-[14px] text-muted">
              {a.expHead.map((h) => (
                <th key={h} scope="col" className="py-3 pr-6 font-normal">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {a.exp.map(([years, where, what], i) => (
              <tr key={where} data-reveal={i} className="border-b border-line/12 align-top">
                <td className="py-5 pr-6 whitespace-nowrap text-accent tabular-nums">{years}</td>
                <td className="py-5 pr-6 text-[clamp(18px,1.6vw,22px)] font-medium tracking-[-0.02em]">{where}</td>
                <td className="py-5 text-muted">{what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section aria-labelledby="stack-title" className={section}>
        <h2 id="stack-title" data-reveal="0" className={h2}>
          {a.stackTitle}
        </h2>
        <dl className="border-b border-line/12">
          {a.stack.map(([label, items], i) => (
            <div key={label} data-reveal={i} className="flex flex-wrap gap-x-8 gap-y-2 border-t border-line/12 py-[22px]">
              <dt className="flex-[0_0_200px] pt-1.5 text-[14px] text-muted">{label}</dt>
              <dd className="m-0 flex-[1_1_320px] text-[clamp(19px,2vw,26px)] leading-[1.35] font-medium tracking-[-0.025em]">{items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="how-title" className={section}>
        <h2 id="how-title" data-reveal="0" className={h2}>
          {a.howTitle}
        </h2>
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-[clamp(40px,5vw,72px)]">
          {a.how.map(([title, text], i) => (
            <li key={title} data-reveal={i} className="border-t border-line pt-6">
              <span className="k-num">0{i + 1}</span>
              <h3 className="mt-[18px] text-[clamp(22px,2vw,26px)] leading-[1.2] font-medium tracking-[-0.025em]">{title}</h3>
              <p className="mt-3.5 text-[16px] leading-[1.6] text-pretty text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Contact cta={t.chrome.cta} title={a.ctaTitle} linkedin />
    </SiteShell>
  );
}
