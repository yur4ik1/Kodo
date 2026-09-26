import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HubSpot Theme, Module & CMS Development",
  description:
    "Custom HubSpot themes and modules: UX/UI plus implementation, or development from approved design files. Fast timelines for templates and custom modules. HubSpot CMS experts.",
  keywords: [
    "HubSpot development agency",
    "HubSpot theme developer",
    "HubSpot custom modules",
    "HubSpot CMS development",
    "HubSpot website design",
    "Figma to HubSpot",
    "HubSpot UX design",
    "HubSpot developer for hire",
  ],
  alternates: {
    canonical: "/hubspot-development",
  },
  openGraph: {
    type: "website",
    url: "/hubspot-development",
    title: "HubSpot Themes & Custom Modules | Kodo",
    description:
      "Custom HubSpot CMS themes and modules. Full-service UX or dev from handoff. Marketing-ready templates.",
    images: [{ url: "/kodo-gradient-bg.png", width: 1200, height: 630, alt: "Kodo - HubSpot Development" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HubSpot Themes & Custom Modules | Kodo",
    description:
      "HubSpot themes and modules - turnkey UX or build from approved designs.",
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
        "Custom HubSpot themes and modules: UX/UI when you need it, or build-only from approved files - any layout your marketing team needs.",
      serviceType: "Web Development",
      url: "https://kodo.build/hubspot-development",
      offers: [
        { "@type": "Offer", name: "Custom module", price: "500", priceCurrency: "USD" },
        { "@type": "Offer", name: "Landing page template", price: "800", priceCurrency: "USD" },
        { "@type": "Offer", name: "Full HubSpot theme", price: "2000", priceCurrency: "USD" },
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
