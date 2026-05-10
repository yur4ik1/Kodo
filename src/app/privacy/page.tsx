import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import ContactModal from "@/components/ContactModal";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "Privacy policy for kodo.build: what we collect when you use the contact form, analytics, and how to reach us.",
};

export default function PrivacyPage() {
  return (
    <>
      <CustomCursor />
      <ContactModal />
      <SmoothScroll>
        <Header />
        <main className="pt-24 pb-20 md:pt-28 md:pb-28">
          <article className="mx-auto max-w-3xl px-6">
            <Breadcrumbs items={[{ label: "Privacy" }]} />
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-8 mb-3 text-foreground">Privacy policy</h1>
            <p className="text-sm text-muted mb-10">Last updated: May 9, 2026</p>

            <h2 className="text-xl font-bold text-foreground mt-10 mb-3">Who we are</h2>
            <p className="text-muted leading-relaxed mb-4">
              This site is operated by Kodo (“we”, “us”). Contact: via the channels listed on{" "}
              <Link href="/#contact" className="text-accent hover:underline font-medium">
                the contact section
              </Link>{" "}
              of this website.
            </p>

            <h2 className="text-xl font-bold text-foreground mt-10 mb-3">What we collect</h2>
            <ul className="list-disc pl-5 space-y-3 text-muted leading-relaxed mb-4">
              <li>
                <span className="font-semibold text-foreground">Messages you send</span> - when you use our contact
                form, chat widget, or email, we receive the information you choose to provide (name, email, project
                details, etc.).
              </li>
              <li>
                <span className="font-semibold text-foreground">Technical data</span> - standard server and analytics
                data may include IP address, browser type, pages viewed, and approximate region. We use this to run and
                improve the site.
              </li>
            </ul>

            <h2 className="text-xl font-bold text-foreground mt-10 mb-3">How we use information</h2>
            <p className="text-muted leading-relaxed mb-4">
              We use your information to respond to inquiries, deliver services you request, and improve our website and
              offerings. We do not sell your personal data.
            </p>

            <h2 className="text-xl font-bold text-foreground mt-10 mb-3">Storage & third parties</h2>
            <p className="text-muted leading-relaxed mb-4">
              Forms and workflows may be processed through infrastructure or tools we use to operate the business (e.g.
              hosting, email, or CRM). Those providers process data on our behalf under their terms and appropriate
              safeguards.
            </p>

            <h2 className="text-xl font-bold text-foreground mt-10 mb-3">Cookies</h2>
            <p className="text-muted leading-relaxed mb-4">
              We may use cookies or local storage for essential site function (theme: automatic by time of day, or your saved light/dark choice) and, where
              applicable, analytics. You can control cookies through your browser settings.
            </p>

            <h2 className="text-xl font-bold text-foreground mt-10 mb-3">Your rights</h2>
            <p className="text-muted leading-relaxed mb-4">
              Depending on where you live, you may have rights to access, correct, or delete personal data we hold, or to
              object to certain processing. Contact us using the details above and we will respond within a reasonable
              time.
            </p>

            <h2 className="text-xl font-bold text-foreground mt-10 mb-3">Changes</h2>
            <p className="text-muted leading-relaxed">
              We may update this policy occasionally. The “Last updated” date at the top will change when we do.
            </p>
          </article>
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
