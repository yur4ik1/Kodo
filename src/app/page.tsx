import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
import Clients from "@/components/Clients";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Studio from "@/components/Studio";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <SiteShell preloader exitIntent>
      <Hero />
      <Clients />
      <Services />
      <Work />
      <Studio />
      <Process />
      <Pricing />
      <FAQ />
      <Contact />
    </SiteShell>
  );
}
