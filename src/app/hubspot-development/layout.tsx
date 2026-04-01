import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HubSpot Theme & Module Development",
  description:
    "Custom HubSpot themes and modules built from your Figma design. Any layout, any functionality - delivered in days, not months.",
  keywords: [
    "HubSpot development",
    "HubSpot theme development",
    "HubSpot custom modules",
    "HubSpot CMS",
    "HubSpot developer",
    "Figma to HubSpot",
    "HubSpot agency",
  ],
  alternates: {
    canonical: "/hubspot-development",
  },
  openGraph: {
    type: "website",
    url: "/hubspot-development",
    title: "HubSpot Theme & Module Development | Kodo",
    description:
      "Custom HubSpot themes and modules built from your Figma design. Any layout, any functionality.",
    images: [{ url: "/kodo-gradient-bg.png", width: 1200, height: 630, alt: "Kodo - HubSpot Development" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HubSpot Theme & Module Development | Kodo",
    description:
      "Custom HubSpot themes and modules - any design, any functionality.",
    images: ["/kodo-gradient-bg.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "HubSpot Theme & Module Development",
      provider: { "@id": "https://kodo.build/#organization" },
      description:
        "Custom HubSpot themes and modules built from scratch - any design from Figma, any functionality your marketing team needs.",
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
          name: "Can you build any design in HubSpot?",
          acceptedAnswer: { "@type": "Answer", text: "Yes. If you have a Figma file, we can build it as a HubSpot theme or set of modules - any layout, any design style." },
        },
        {
          "@type": "Question",
          name: "Can you build custom functionality in HubSpot?",
          acceptedAnswer: { "@type": "Answer", text: "Yes. We build custom modules with any functionality - interactive tools, dynamic content, custom forms, pricing calculators and more." },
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
