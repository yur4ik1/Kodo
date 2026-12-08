import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
import Clients from "@/components/Clients";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Studio from "@/components/Studio";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import { getDict } from "@/i18n";
import { localePath, type Locale } from "@/i18n/config";

export default function HomeView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const h = t.home;
  const cta = t.chrome.cta;
  return (
    <SiteShell locale={locale} chrome={t.chrome} preloader>
      <Hero t={h.hero} cta={cta} />
      <Clients title={h.clients.title} />
      <Services t={h.services} cta={cta} locale={locale} />
      <Work t={h.work} />
      <Studio t={h.about} q={h.testimonial} aboutHref={localePath(locale, "/about")} />
      <Process title={h.process.title} steps={h.process.steps} />
      <FAQ title={h.faq.title} items={h.faq.items} />
      <Contact cta={cta} title={h.contact.title} text={h.contact.text} />
    </SiteShell>
  );
}
