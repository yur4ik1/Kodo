import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on design, Webflow, HubSpot, React, and shipping products for startups-guides, case studies, and practical advice from Kodo.",
  keywords: [
    "web design and development",
    "web development blog",
    "Webflow tips",
    "React development guide",
    "HubSpot development",
    "startup product design",
    "case studies",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    type: "website",
    url: "/blog",
    title: "Blog | Kodo",
    description:
      "Design, engineering, and shipping for startups-guides and case studies from Kodo.",
    images: [{ url: "/kodo-gradient-bg.png", width: 1200, height: 630, alt: "Kodo Blog" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Kodo",
    description:
      "Design, engineering, and shipping for startups.",
    images: ["/kodo-gradient-bg.png"],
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
        "Notes on design, Webflow, HubSpot, React, and shipping products for startups.",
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
