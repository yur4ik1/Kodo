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
    default: "Kodo — Webflow & React Development Agency",
    template: "%s | Kodo",
  },
  description:
    "Kodo builds high-performing Webflow and React websites focused on speed, conversion, and scalable growth. Fast launch, no agency overhead.",
  keywords: [
    "Webflow development agency",
    "React development agency",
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
    title: "Kodo — Webflow & React Development Agency",
    description:
      "Fast, scalable Webflow and React solutions built for performance, conversion, and long-term growth.",
    images: [
      {
        url: "/kodo-gradient-bg.png",
        width: 1200,
        height: 630,
        alt: "Kodo — Webflow & React Development Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kodo — Webflow & React Development Agency",
    description:
      "Fast, scalable Webflow and React solutions built for performance and growth.",
    images: ["/kodo-gradient-bg.png"],
  },
  verification: {
    google: "FctRn1nrWUS_VLX88ZpcqVTCcqDWi_kzfh3fC0qhIkI",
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
        "Kodo builds high-performing Webflow and React websites focused on speed, conversion, and scalable growth.",
    },
    {
      "@type": "FAQPage",
      "@id": "https://kodo.build/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "How fast can you build a website?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most projects are delivered in 2-4 weeks.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need a design?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Not necessarily. We can work with your design or create a simple, effective layout.",
          },
        },
        {
          "@type": "Question",
          name: "How do I know what I need - Webflow or React?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We help you choose the right solution based on your goals. No unnecessary complexity.",
          },
        },
        {
          "@type": "Question",
          name: "Can you improve my existing site?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes - we often optimize and rebuild underperforming websites.",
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
    },
    {
      "@type": "Service",
      "@id": "https://kodo.build/#react-service",
      name: "Custom React App Development",
      provider: { "@id": "https://kodo.build/#organization" },
      description:
        "Custom React applications — dashboards, SaaS interfaces, and internal tools with scalable architecture.",
      serviceType: "Web Development",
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
      </body>
    </html>
  );
}
