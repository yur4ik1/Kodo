import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
import Clients from "@/components/Clients";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Studio from "@/components/Studio";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import type { IconName } from "@/components/Icon";
import { getDict } from "@/i18n";
import type { Locale } from "@/i18n/config";

/* Icons for dict.home.process.steps (same order) */
const STEP_ICONS: IconName[] = ["search", "file-text", "pen-tool", "rocket", "wrench"];

export default function HomeView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const h = t.home;
  return (
    <SiteShell locale={locale} chrome={t.chrome} preloader exitIntent>
      <Hero t={h.hero} />
      <Clients title={h.clients.title} />
      <Services t={h.services} locale={locale} />
      <Work t={h.work} />
      <Studio t={h.studio} />
      <Process
        eyebrow={h.process.eyebrow}
        title={h.process.title}
        lead={h.process.lead}
        note={
          <>
            <strong className="font-semibold text-cream">{h.process.noteStrong}</strong> {h.process.noteText}
          </>
        }
        steps={h.process.steps.map((s, i) => ({ ...s, icon: STEP_ICONS[i] }))}
        cta={h.process.cta}
      />
      <FAQ title={h.faq.title} lead={h.faq.lead} items={h.faq.items} />
      <Contact t={h.contact} />
    </SiteShell>
  );
}
