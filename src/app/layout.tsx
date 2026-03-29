import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Bricolage_Grotesque } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kodo.build"),
  title: {
    default: "Kodo — Webflow, HubSpot & React Development Agency",
    template: "%s | Kodo",
  },
  description:
    "Kodo builds high-performing Webflow, HubSpot, and React websites focused on speed, conversion, and scalable growth. Fast launch, no agency overhead.",
  keywords: [
    "Webflow development agency",
    "React development agency",
    "HubSpot development agency",
    "HubSpot theme development",
    "HubSpot custom modules",
    "Next.js development",
    "website performance optimization",
    "conversion-focused websites",
    "SaaS website development",
    "startup web development",
    "Webflow developer",
    "React developer for hire",
    "custom web app development",
  ],
  authors: [{ name: "Kodo Agency" }],
  creator: "Kodo Agency",
  publisher: "Kodo Agency",
  category: "technology",
  applicationName: "Kodo",
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Kodo",
    title: "Kodo — Webflow, HubSpot & React Development Agency",
    description:
      "Fast, scalable Webflow, HubSpot, and React solutions built for performance, conversion, and long-term growth.",
    images: [
      {
        url: "/kodo-gradient-bg.png",
        width: 1200,
        height: 630,
        alt: "Kodo — Webflow, HubSpot & React Development Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kodo — Webflow, HubSpot & React Development Agency",
    description:
      "Fast, scalable Webflow, HubSpot, and React solutions built for performance and growth.",
    images: ["/kodo-gradient-bg.png"],
  },
  verification: {
    google: "AjGCYrOzh2mRg1cvbMg5D119tQU4UoQhqRn6aRic6nU",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  manifest: "/manifest.webmanifest",
  other: {
    "theme-color": "#7c3aed",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://kodo.build/#organization",
      name: "Kodo",
      url: "https://kodo.build",
      logo: {
        "@type": "ImageObject",
        url: "https://kodo.build/logo.svg",
      },
      sameAs: [
        "https://www.linkedin.com/in/yurii-kachan-37919a224/",
        "https://t.me/yur4ik_69",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: "yuriiklevets@gmail.com",
        availableLanguage: ["English", "Ukrainian"],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://kodo.build/#website",
      url: "https://kodo.build",
      name: "Kodo",
      publisher: { "@id": "https://kodo.build/#organization" },
      description:
        "Kodo builds high-performing Webflow, HubSpot, and React websites focused on speed, conversion, and scalable growth.",
    },
    {
      "@type": "FAQPage",
      "@id": "https://kodo.build/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do I need a Figma design to start?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Not necessarily. If you have a Figma file ready, we'll build from it. If not, we offer full design + development packages.",
          },
        },
        {
          "@type": "Question",
          name: "How much does a website cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A landing page starts at $800, a multi-page site from $2,000, React apps from $4,000. We send a clear quote within 24 hours after you describe your project.",
          },
        },
        {
          "@type": "Question",
          name: "How long does it take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Landing page: 7-10 days. Multi-page site: 2-3 weeks. React app: 3-5 weeks. We always agree on a deadline upfront.",
          },
        },
        {
          "@type": "Question",
          name: "What if I need design too?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We work with a designer and offer full-service packages — from idea to launched product.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer ongoing support?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We have monthly retainer plans for updates, improvements, and new features.",
          },
        },
        {
          "@type": "Question",
          name: "How do we communicate during the project?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Via Notion and Loom updates. You always know what's happening without scheduling calls.",
          },
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://kodo.build/#webflow-service",
      name: "Webflow Website Development",
      provider: { "@id": "https://kodo.build/#organization" },
      description:
        "Launch your marketing site in weeks — not months. Fast, responsive, and easy to manage.",
      serviceType: "Web Development",
      url: "https://kodo.build/webflow-development",
    },
    {
      "@type": "Service",
      "@id": "https://kodo.build/#react-service",
      name: "Custom React App Development",
      provider: { "@id": "https://kodo.build/#organization" },
      description:
        "Custom React applications — dashboards, SaaS interfaces, and internal tools with scalable architecture.",
      serviceType: "Web Development",
      url: "https://kodo.build/react-development",
    },
    {
      "@type": "Service",
      "@id": "https://kodo.build/#hubspot-service",
      name: "HubSpot Theme & Module Development",
      provider: { "@id": "https://kodo.build/#organization" },
      description:
        "Custom HubSpot themes and modules built from scratch — any design, any functionality, fully integrated with HubSpot CMS.",
      serviceType: "Web Development",
      url: "https://kodo.build/hubspot-development",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${bricolage.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="overflow-x-hidden">
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MV9RPB7R6L"
          strategy="afterInteractive"
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              window.gtag = function(){window.dataLayer.push(arguments);};
              window.gtag('js', new Date());
              window.gtag('config', 'G-MV9RPB7R6L');
            `,
          }}
        />
        <Script
          id="clarity-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "w1tf5zz5qv");
            `,
          }}
        />
        <Script
          id="tawk-to"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              (function(){
                var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
                s1.async=true;
                s1.src='https://embed.tawk.to/69c6f5d91d6d2e1c3dc1189b/1jkoj0mid';
                s1.charset='UTF-8';
                s1.setAttribute('crossorigin','*');
                s0.parentNode.insertBefore(s1,s0);
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
