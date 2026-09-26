import { Fragment } from "react";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import SectionLink from "@/components/SectionLink";
import { getDict } from "@/i18n";
import { localePath, type Locale } from "@/i18n/config";

export default function PrivacyView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const p = t.privacy;
  return (
    <SiteShell locale={locale} chrome={t.chrome}>
      <PageHero
        crumbs={[{ label: p.crumb }]}
        crumbHome={{ label: t.chrome.breadcrumbs.home, href: localePath(locale, "/") }}
        crumbLabel={t.chrome.breadcrumbs.label}
        title={p.title}
        lead={p.updated}
        size="md"
        horizon={false}
      />

      <article
        data-reveal="0"
        className="k-prose mx-auto max-w-[760px] px-[clamp(16px,4vw,40px)] pt-[clamp(64px,8vw,104px)] pb-[clamp(96px,12vw,160px)]"
      >
        <h2>{p.whoTitle}</h2>
        <p>
          {p.whoBefore} <SectionLink hash="#contact">{p.whoLink}</SectionLink> {p.whoAfter}
        </p>

        <h2>{p.collectTitle}</h2>
        <ul>
          {p.collect.map((c) => (
            <li key={c.strong}>
              <strong>{c.strong}</strong> - {c.text}
            </li>
          ))}
        </ul>

        {p.sections.map((s) => (
          <Fragment key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </Fragment>
        ))}
      </article>
    </SiteShell>
  );
}
