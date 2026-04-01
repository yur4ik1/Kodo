import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Webflow Development Agency for Startups",
  description:
    "We build pixel-perfect Webflow sites from Figma - landing pages in 7 days, multi-page sites in 2 weeks. Fast, clean, SEO-ready.",
  keywords: [
    "Webflow development",
    "Webflow agency",
    "Figma to Webflow",
    "Webflow developer",
    "Webflow CMS",
    "responsive Webflow sites",
    "Webflow landing page",
  ],
  alternates: {
    canonical: "/webflow-development",
  },
  openGraph: {
    type: "website",
    url: "/webflow-development",
    title: "Webflow Development Agency for Startups | Kodo",
    description:
      "Pixel-perfect Webflow sites from Figma - landing pages in 7 days, multi-page sites in 2 weeks.",
    images: [{ url: "/kodo-gradient-bg.png", width: 1200, height: 630, alt: "Kodo - Webflow Development" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Webflow Development Agency for Startups | Kodo",
    description:
      "Pixel-perfect Webflow sites from Figma - fast, clean, SEO-ready.",
    images: ["/kodo-gradient-bg.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Webflow Website Development",
      provider: { "@id": "https://kodo.build/#organization" },
      description:
        "We build pixel-perfect Webflow sites from Figma - landing pages in 7 days, multi-page sites in 2 weeks. Fast, clean, SEO-ready.",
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
          name: "Do I need a Figma file to start?",
          acceptedAnswer: { "@type": "Answer", text: "Yes, for Webflow projects we build from your Figma design. No Figma? We offer full design + development packages." },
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
