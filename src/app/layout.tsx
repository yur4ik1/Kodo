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
    default: "Kodo - Webflow & React Development Agency",
    template: "%s | Kodo",
  },
  description:
    "Kodo builds high-performing Webflow and React websites focused on speed, conversion, and scalable growth.",
  keywords: [
    "Webflow development agency",
    "React development agency",
    "Next.js development",
    "website performance optimization",
    "conversion-focused websites",
    "SaaS website development",
    "startup web development",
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
    siteName: "Kodo Agency",
    title: "Kodo - Webflow & React Development Agency",
    description:
      "Fast, scalable Webflow and React solutions built for performance, conversion, and long-term growth.",
    images: [
      {
        url: "/kodo-gradient-bg.png",
        width: 1200,
        height: 630,
        alt: "Kodo Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kodo - Webflow & React Development Agency",
    description:
      "Fast, scalable Webflow and React solutions built for performance and growth.",
    creator: "@kodoagency",
    images: ["/kodo-gradient-bg.png"],
  },
  verification: {
    google: "FctRn1nrWUS_VLX88ZpcqVTCcqDWi_kzfh3fC0qhIkI",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${bricolage.variable} antialiased`}>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MV9RPB7R6L"
          strategy="beforeInteractive"
        />
        <Script
          id="gtag-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-MV9RPB7R6L');
            `,
          }}
        />
      </head>
      <body className="overflow-x-hidden">{children}</body>
    </html>
  );
}
