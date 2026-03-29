import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "React & Next.js Development Agency",
  description:
    "We build custom React and Next.js web apps for startups and SaaS — dashboards, integrations, and scalable interfaces in 3–5 weeks.",
  keywords: [
    "React development agency",
    "Next.js development",
    "React developer for hire",
    "SaaS development",
    "custom web app",
    "TypeScript development",
    "Supabase integration",
  ],
  alternates: {
    canonical: "/react-development",
  },
  openGraph: {
    type: "website",
    url: "/react-development",
    title: "React & Next.js Development Agency | Kodo",
    description:
      "Custom React and Next.js web apps for startups and SaaS — dashboards, interfaces, and products built to scale.",
    images: [{ url: "/kodo-gradient-bg.png", width: 1200, height: 630, alt: "Kodo — React Development" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "React & Next.js Development Agency | Kodo",
    description:
      "Custom React and Next.js web apps — dashboards, integrations, built to scale.",
    images: ["/kodo-gradient-bg.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom React & Next.js App Development",
      provider: { "@id": "https://kodo.build/#organization" },
      description:
        "We build custom React and Next.js web apps for startups and SaaS — dashboards, integrations, and scalable interfaces.",
      serviceType: "Web Development",
      url: "https://kodo.build/react-development",
      offers: [
        { "@type": "Offer", name: "React Web App", price: "3000", priceCurrency: "USD" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What tech stack do you use?",
          acceptedAnswer: { "@type": "Answer", text: "React, Next.js, TypeScript, Supabase, Stripe, OAuth. We pick the right tools for your specific project." },
        },
        {
          "@type": "Question",
          name: "Can you migrate my existing site to Next.js?",
          acceptedAnswer: { "@type": "Answer", text: "Yes, migrations are one of our specialties. We recently migrated SOAX from HubSpot to Next.js and cut their load time by 3x." },
        },
        {
          "@type": "Question",
          name: "Do you provide ongoing support after launch?",
          acceptedAnswer: { "@type": "Answer", text: "Yes, we offer monthly retainer plans for updates, new features and improvements." },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://kodo.build" },
        { "@type": "ListItem", position: 2, name: "React Development" },
      ],
    },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
