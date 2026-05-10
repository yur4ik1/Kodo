import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HubSpot Theme, Module & UX Implementation",
  description:
    "Custom HubSpot themes and modules: turnkey UX/UI plus build, or implementation from approved design files. Delivered in days-not months.",
  keywords: [
    "HubSpot development",
    "HubSpot theme development",
    "HubSpot custom modules",
    "HubSpot CMS",
    "HubSpot developer",
    "Figma to HubSpot",
    "HubSpot UX",
    "HubSpot agency",
  ],
  alternates: {
    canonical: "/hubspot-development",
  },
  openGraph: {
    type: "website",
    url: "/hubspot-development",
    title: "HubSpot Theme, Module & UX Implementation | Kodo",
    description:
      "Turnkey HubSpot UX + engineering, or dev from your handoff. Any layout, any functionality.",
    images: [{ url: "/kodo-gradient-bg.png", width: 1200, height: 630, alt: "Kodo - HubSpot Development" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HubSpot Theme, Module & UX Implementation | Kodo",
    description:
      "Custom HubSpot themes and modules-handoff or full-service UX and build.",
    images: ["/kodo-gradient-bg.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "HubSpot Theme, Module & UX Development",
      provider: { "@id": "https://kodo.build/#organization" },
      description:
        "Custom HubSpot themes and modules: UX/UI when you need it, or build-only from approved files-any layout, any functionality your marketing team needs.",
      serviceType: "Web Development",
      url: "https://kodo.build/hubspot-development",
      offers: [
        { "@type": "Offer", name: "Custom module", price: "500", priceCurrency: "USD" },
        { "@type": "Offer", name: "Landing page template", price: "800", priceCurrency: "USD" },
        { "@type": "Offer", name: "Full HubSpot theme", price: "2000", priceCurrency: "USD" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you only build from Figma?",
          acceptedAnswer: { "@type": "Answer", text: "No. We frequently implement from Figma or other specs, and we also run turnkey engagements where we shape UX/UI before HubSpot development. The proposal separates design and dev deliverables." },
        },
        {
          "@type": "Question",
          name: "Can you match complex layouts in HubSpot?",
          acceptedAnswer: { "@type": "Answer", text: "Yes-custom themes and modules support sophisticated marketing layouts. Share your handoff or references and we confirm feasibility in the proposal." },
        },
        {
          "@type": "Question",
          name: "Can you build custom functionality in HubSpot?",
          acceptedAnswer: { "@type": "Answer", text: "Yes. We build custom modules with interactive tools, dynamic content, custom forms, pricing calculators, and more." },
        },
        {
          "@type": "Question",
          name: "Do you work with existing HubSpot sites?",
          acceptedAnswer: { "@type": "Answer", text: "Yes. We can add new modules to your existing HubSpot site or rebuild the entire theme from scratch." },
        },
        {
          "@type": "Question",
          name: "How long does a HubSpot theme take?",
          acceptedAnswer: { "@type": "Answer", text: "A single landing page template: 7-10 days. Full theme with multiple templates: 3-4 weeks. Individual custom module: 3-5 days." },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://kodo.build" },
        { "@type": "ListItem", position: 2, name: "HubSpot Development" },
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
