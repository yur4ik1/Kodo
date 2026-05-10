import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "React & Next.js Development for SaaS and Startups",
  description:
    "React and Next.js apps: product UI/UX when you need it, or build from your design system. Dashboards, SaaS marketing sites, auth, Stripe, Supabase. Typical web app build ~3-5 weeks.",
  keywords: [
    "Next.js development agency",
    "React development agency",
    "React developer for hire",
    "SaaS web application development",
    "TypeScript React developer",
    "Supabase integration",
    "Stripe integration Next.js",
    "dashboard UI development",
    "website migration to Next.js",
  ],
  alternates: {
    canonical: "/react-development",
  },
  openGraph: {
    type: "website",
    url: "/react-development",
    title: "React & Next.js Development | Kodo",
    description:
      "Next.js and React: UX-led product work or implementation from your system. Integrations, performance, documentation.",
    images: [{ url: "/kodo-gradient-bg.png", width: 1200, height: 630, alt: "Kodo - React Development" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "React & Next.js Development | Kodo",
    description:
      "SaaS and marketing products on Next.js - UX-led or build from your design system.",
    images: ["/kodo-gradient-bg.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom React, Next.js & Product UI Development",
      provider: { "@id": "https://kodo.build/#organization" },
      description:
        "Custom React and Next.js products: UX/UI for complex interfaces when needed, plus scalable engineering, integrations, and handoff documentation.",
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
          name: "Do you design the product UI or only build it?",
          acceptedAnswer: { "@type": "Answer", text: "Both. We can lead UX/UI for dashboards and marketing surfaces, or build strictly from your components and design system. Roles and deliverables are defined in the proposal." },
        },
        {
          "@type": "Question",
          name: "What tech stack do you use?",
          acceptedAnswer: { "@type": "Answer", text: "React, Next.js, TypeScript, Supabase, Stripe, OAuth. We pick the right tools for your specific project." },
        },
        {
          "@type": "Question",
          name: "Can you migrate my existing site to Next.js?",
          acceptedAnswer: { "@type": "Answer", text: "Yes. Migrations are a core strength. We migrated SOAX from HubSpot to Next.js with documented load time and Core Web Vitals improvements." },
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
