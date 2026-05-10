import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Webflow Design & Development for Startups",
  description:
    "Webflow agency: turnkey UI/UX plus build, or pixel-perfect development from Figma and design handoffs. Marketing sites, CMS, interactions. Typical landing page ~7 days, multi-page ~2 weeks.",
  keywords: [
    "Webflow development agency",
    "Webflow design agency",
    "Webflow expert",
    "Figma to Webflow",
    "Webflow developer for hire",
    "Webflow CMS setup",
    "responsive Webflow website",
    "Webflow landing page design",
    "Webflow SEO",
    "UI UX Webflow",
  ],
  alternates: {
    canonical: "/webflow-development",
  },
  openGraph: {
    type: "website",
    url: "/webflow-development",
    title: "Webflow Design & Development | Kodo",
    description:
      "Webflow sites: design + development or build from handoff. CMS, motion, SEO-minded markup. Fast timelines, fixed scope.",
    images: [{ url: "/kodo-gradient-bg.png", width: 1200, height: 630, alt: "Kodo - Webflow Development" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Webflow Design & Development | Kodo",
    description:
      "Turnkey Webflow UX/UI or dev from Figma. Clean structure, CMS, performance-minded delivery.",
    images: ["/kodo-gradient-bg.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Webflow Design & Website Development",
      provider: { "@id": "https://kodo.build/#organization" },
      description:
        "Webflow marketing websites: UI/UX and implementation together, or development-only from Figma and design handoffs. CMS, motion, technical SEO foundations, fixed timelines.",
      serviceType: "Web Development",
      url: "https://kodo.build/webflow-development",
      offers: [
        { "@type": "Offer", name: "Landing page", price: "500", priceCurrency: "USD" },
        { "@type": "Offer", name: "Multi-page site", price: "1000", priceCurrency: "USD" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do I need a finished design file to start?",
          acceptedAnswer: { "@type": "Answer", text: "No. We often implement from Figma or other handoffs, and we also deliver turnkey UI/UX plus Webflow development. Scope, deliverables, and revision rounds are fixed before kickoff." },
        },
        {
          "@type": "Question",
          name: "Can you work with my existing Webflow site?",
          acceptedAnswer: { "@type": "Answer", text: "Yes, we can jump into any existing project for updates, improvements or a full rebuild." },
        },
        {
          "@type": "Question",
          name: "Do you set up the CMS?",
          acceptedAnswer: { "@type": "Answer", text: "Yes, CMS setup is included in all multi-page projects." },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://kodo.build" },
        { "@type": "ListItem", position: 2, name: "Webflow Development" },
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
