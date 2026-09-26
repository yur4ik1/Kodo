import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import SectionLink from "@/components/SectionLink";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "Privacy policy for kodo.build: what we collect when you use the contact form, analytics, and how to reach us.",
};

export default function PrivacyPage() {
  return (
    <SiteShell>
      <PageHero crumbs={[{ label: "Privacy" }]} title="Privacy policy" lead="Last updated: May 9, 2026" size="md" horizon={false} />

      <article
        data-reveal="0"
        className="k-prose mx-auto max-w-[760px] px-[clamp(16px,4vw,40px)] pt-[clamp(64px,8vw,104px)] pb-[clamp(96px,12vw,160px)]"
      >
        <h2>Who we are</h2>
        <p>
          This site is operated by Kodo (“we”, “us”). Contact: via the channels listed on{" "}
          <SectionLink hash="#contact">the contact section</SectionLink> of this website.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li>
            <strong>Messages you send</strong> - when you use our contact form, chat widget, or email, we receive the
            information you choose to provide (name, email, project details, etc.).
          </li>
          <li>
            <strong>Technical data</strong> - standard server and analytics data may include IP address, browser type,
            pages viewed, and approximate region. We use this to run and improve the site.
          </li>
        </ul>

        <h2>How we use information</h2>
        <p>
          We use your information to respond to inquiries, deliver services you request, and improve our website and
          offerings. We do not sell your personal data.
        </p>

        <h2>Storage & third parties</h2>
        <p>
          Forms and workflows may be processed through infrastructure or tools we use to operate the business (e.g.
          hosting, email, or CRM). Those providers process data on our behalf under their terms and appropriate
          safeguards.
        </p>

        <h2>Cookies</h2>
        <p>
          We may use cookies or local storage for essential site function and, where applicable, analytics. You can
          control cookies through your browser settings.
        </p>

        <h2>Your rights</h2>
        <p>
          Depending on where you live, you may have rights to access, correct, or delete personal data we hold, or to
          object to certain processing. Contact us using the details above and we will respond within a reasonable time.
        </p>

        <h2>Changes</h2>
        <p>We may update this policy occasionally. The “Last updated” date at the top will change when we do.</p>
      </article>
    </SiteShell>
  );
}
