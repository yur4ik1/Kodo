import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Case studies, guides, and notes on Webflow, HubSpot, Next.js, performance (Core Web Vitals), and shipping products for startups - from Kodo.",
  keywords: [
    "web performance case study",
    "Next.js migration case study",
    "Webflow development tips",
    "HubSpot CMS guide",
    "Core Web Vitals",
    "startup product design",
    "SaaS marketing site",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    type: "website",
    url: "/blog",
    locale: "en_US",
    title: "Blog | Kodo",
    description:
      "Case studies and guides: Webflow, HubSpot, Next.js, performance, and product shipping.",
    images: [{ url: "/og/kodo-en.png", width: 1200, height: 630, alt: "Kodo Blog" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Kodo",
    description:
      "Design, engineering, and shipping for startups.",
    images: ["/og/kodo-en.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": "https://kodo.build/blog",
      name: "Kodo Blog",
      description:
        "Case studies and practical articles on Webflow, HubSpot, Next.js, Core Web Vitals, and building for startups.",
      publisher: { "@id": "https://kodo.build/#organization" },
      url: "https://kodo.build/blog",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://kodo.build" },
        { "@type": "ListItem", position: 2, name: "Blog" },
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
