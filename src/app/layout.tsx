import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import Script from "next/script";
import { CONTACT } from "@/lib/site";
import "./globals.css";

/* Onest, the only typeface: regular for text, medium for headings */
const onest = Onest({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-onest",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#fbfaf7",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://kodo.build"),
  title: {
    default: "AI Engineer: AI Agents, Automations & AI Apps | Kodo",
    template: "%s | Kodo",
  },
  description:
    "I build AI into products and business processes: AI agents, automations and AI-powered web and mobile apps. First reply within 24 hours.",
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
    title: "AI Engineer: AI Agents, Automations & AI Apps | Kodo",
    description:
      "I build AI into products and business processes: AI agents, automations and AI-powered web and mobile apps. First reply within 24 hours.",
    images: [{ url: "/og/kodo-en.png", width: 1200, height: 630, alt: "Kodo - AI engineering by Yurii Kachan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Engineer: AI Agents, Automations & AI Apps | Kodo",
    description: "I build AI into products and business processes: AI agents, automations and AI-powered web and mobile apps. First reply within 24 hours.",
    images: ["/og/kodo-en.png"],
  },
  verification: {
    google: "AjGCYrOzh2mRg1cvbMg5D119tQU4UoQhqRn6aRic6nU",
  },
  manifest: "/manifest.webmanifest",
};

/* Site-wide entities: Kodo, the site and its founder. Pages add their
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
        "Kodo is the AI engineering practice of Yurii Kachan (Юрій Качан): AI agents, automations and AI-powered web and mobile apps, built by one engineer.",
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
      jobTitle: "AI Engineer",
      description:
        "AI engineer from Ukraine with 6+ years in product development. Builds AI agents, automations and AI-powered web and mobile apps.",
      url: "https://kodo.build/about",
      image: "https://kodo.build/team/yurii-kachan-studio.jpg",
      worksFor: { "@id": "https://kodo.build/#organization" },
      nationality: { "@type": "Country", name: "Ukraine" },
      knowsLanguage: ["en", "uk"],
      knowsAbout: ["AI agents", "LLM integrations", "OpenAI API", "Claude API", "MCP", "Automation", "TypeScript", "React", "Next.js", "React Native", "Node.js", "Webflow", "HubSpot CMS"],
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
        "I build AI into products and business processes: AI agents, automations and AI-powered web and mobile apps. First reply within 24 hours.",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={onest.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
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
