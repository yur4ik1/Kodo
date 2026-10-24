import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { CONTACT } from "@/lib/site";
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
  themeColor: "#ffffff",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://kodo.build"),
  title: {
    default: "Kodo | Design-led Webflow, HubSpot and React studio",
    template: "%s | Kodo",
  },
  description:
    "Senior-led studio for Webflow, HubSpot and Next.js, founded by Yurii Kachan. SimplyNode: ~700 pages moved from Webflow to Next.js + Storyblok, PageSpeed 90+ on mobile, Core Web Vitals passed.",
  authors: [{ name: "Yurii Kachan", url: "https://kodo.build/about" }],
  creator: "Kodo",
  publisher: "Kodo",
  category: "technology",
  applicationName: "Kodo",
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
    siteName: "Kodo",
    title: "Kodo | Webflow, HubSpot & Next.js studio",
    description:
      "Webflow, HubSpot and Next.js builds that stay fast. Senior-led, fixed scope, first reply within 24 hours.",
    images: [{ url: "/og/kodo-en.png", width: 1200, height: 630, alt: "Kodo - Webflow, HubSpot and Next.js studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kodo | Webflow, HubSpot & Next.js studio",
    description: "Webflow, HubSpot and Next.js builds that stay fast. Senior-led, fixed scope.",
    images: ["/og/kodo-en.png"],
  },
  verification: {
    google: "AjGCYrOzh2mRg1cvbMg5D119tQU4UoQhqRn6aRic6nU",
  },
  manifest: "/manifest.webmanifest",
};

/* Site-wide entities: the studio, the site and its founder. Pages add their
   own nodes (Service, ProfilePage, FAQPage, Article) pointing at these @ids. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://kodo.build/#organization",
      name: "Kodo",
      url: "https://kodo.build",
      logo: { "@type": "ImageObject", url: "https://kodo.build/icon.png" },
      founder: { "@id": "https://kodo.build/#founder" },
      sameAs: [CONTACT.linkedin, CONTACT.telegram],
      description:
        "Kodo is a senior-led design and engineering studio for Webflow, HubSpot CMS and React / Next.js, founded by Yurii Kachan (Юрій Качан). Turnkey UI/UX and build, or development from an approved design.",
      areaServed: "Worldwide",
      knowsLanguage: ["en", "uk"],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: CONTACT.email,
        availableLanguage: ["English", "Ukrainian"],
      },
    },
    {
      "@type": "Person",
      "@id": "https://kodo.build/#founder",
      name: "Yurii Kachan",
      alternateName: ["Юрій Качан", "Yuriy Kachan", "Юрий Качан"],
      jobTitle: "Founder and lead developer",
      description:
        "Senior full-stack and frontend developer from Ukraine, founder of Kodo. Web applications, system architecture and fast marketing sites on Webflow, HubSpot and Next.js.",
      url: "https://kodo.build/about",
      image: "https://kodo.build/team/yurii-kachan-studio.jpg",
      worksFor: { "@id": "https://kodo.build/#organization" },
      nationality: { "@type": "Country", name: "Ukraine" },
      knowsLanguage: ["en", "uk"],
      knowsAbout: ["TypeScript", "React", "Next.js", "Node.js", "NestJS", "Angular", "Webflow", "HubSpot CMS", "Core Web Vitals", "Web performance"],
      sameAs: [CONTACT.linkedin, CONTACT.telegram, CONTACT.github],
    },
    {
      "@type": "WebSite",
      "@id": "https://kodo.build/#website",
      url: "https://kodo.build",
      name: "Kodo",
      inLanguage: ["en", "uk"],
      publisher: { "@id": "https://kodo.build/#organization" },
      description:
        "Kodo builds fast, conversion-focused sites and apps on Webflow, HubSpot and Next.js. Case study: SimplyNode, ~700 pages moved to Next.js with PageSpeed 90+ on mobile.",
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
        {/* Static root layout can't know the locale: set <html lang> for /uk before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `var p=location.pathname;if(p==="/uk"||p.indexOf("/uk/")===0)document.documentElement.lang="uk"`,
          }}
        />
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
