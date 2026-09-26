import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";

/* Switzer, self-hosted variable font — the only typeface in the design. */
const switzer = localFont({
  src: "./fonts/Switzer-Variable.woff2",
  variable: "--font-switzer",
  display: "swap",
  weight: "100 900",
  /* Glyphs Switzer lacks (→, ×) fall back to system-ui, as in the design */
  adjustFontFallback: false,
  fallback: ["system-ui", "sans-serif"],
});

export const viewport: Viewport = {
  themeColor: "#120d0b",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://kodo.build"),
  title: {
    default: "Kodo | Design-led Webflow, HubSpot and React studio",
    template: "%s | Kodo",
  },
  description:
    "Senior-led studio for Webflow, HubSpot and Next.js. SimplyNode: ~700 pages moved from Webflow to Next.js + Storyblok, PageSpeed 90+ on mobile, Core Web Vitals passed. SOAX: 3× faster loads. Turnkey UI/UX and build, or dev from your handoff.",
  keywords: [
    "UI UX design agency",
    "Webflow design and development",
    "Figma to Webflow",
    "HubSpot theme development",
    "HubSpot custom modules",
    "HubSpot CMS developer",
    "React development agency",
    "Next.js development agency",
    "website migration services",
    "Core Web Vitals optimization",
    "headless CMS development",
    "product design and development",
    "conversion-focused websites",
    "SaaS website development",
    "startup web development",
    "Webflow developer for hire",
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
    title: "Kodo | Webflow, HubSpot & Next.js - Performance-Led Builds",
    description:
      "Webflow, HubSpot, and Next.js: documented SOAX migration (3× faster, +42% organic, strong CWV). Turnkey or handoff. Quotes within 24h.",
    images: [
      {
        url: "/kodo-gradient-bg.png",
        width: 1200,
        height: 630,
        alt: "Kodo - Webflow, HubSpot, and Next.js design and development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kodo | Webflow, HubSpot & Next.js Studio",
    description:
      "SOAX case: 3× faster loads, green Core Web Vitals. Webflow, HubSpot, Next.js. Senior-led, fixed scope.",
    images: ["/kodo-gradient-bg.png"],
  },
  verification: {
    google: "AjGCYrOzh2mRg1cvbMg5D119tQU4UoQhqRn6aRic6nU",
  },
  manifest: "/manifest.webmanifest",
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
      description:
        "Kodo is a senior-led design and engineering studio focused on Webflow, HubSpot CMS, and React / Next.js. Public case studies include measurable performance and SEO outcomes.",
      areaServed: "Worldwide",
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
        "Kodo builds fast, conversion-focused sites and apps on Webflow, HubSpot, and Next.js. Read the SOAX migration case study for Core Web Vitals, load time, and organic traffic results.",
    },
    {
      "@type": "Service",
      "@id": "https://kodo.build/#webflow-service",
      name: "Webflow Design & Website Development",
      provider: { "@id": "https://kodo.build/#organization" },
      description:
        "Webflow marketing sites: UI/UX and build under one scope, or pixel-perfect implementation from Figma and other handoffs. Fast launch, CMS-ready, SEO-minded.",
      serviceType: "Web Development",
      url: "https://kodo.build/webflow-development",
    },
    {
      "@type": "Service",
      "@id": "https://kodo.build/#react-service",
      name: "React & Next.js Product Development",
      provider: { "@id": "https://kodo.build/#organization" },
      description:
        "Custom React and Next.js products - UX/UI when you need it, or build from your design system - with scalable architecture and integrations.",
      serviceType: "Web Development",
      url: "https://kodo.build/react-development",
    },
    {
      "@type": "Service",
      "@id": "https://kodo.build/#hubspot-service",
      name: "HubSpot Theme & Module Development",
      provider: { "@id": "https://kodo.build/#organization" },
      description:
        "Custom HubSpot themes and modules: design + implementation together, or dev-only from approved files - fully integrated with HubSpot CMS.",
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
    <html lang="en" className={switzer.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MV9RPB7R6L"
          strategy="lazyOnload"
        />
        <Script
          id="gtag-init"
          strategy="lazyOnload"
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
          strategy="lazyOnload"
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
      </body>
    </html>
  );
}
