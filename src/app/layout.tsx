import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Bricolage_Grotesque } from "next/font/google";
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
  title: "Kodo — Websites built faster with us",
  description: "We build high-performing Webflow & React websites from your Figma designs — on time, every time.",
  keywords: ["Webflow development", "React development", "web design agency", "SaaS website development", "Next.js development", "frontend development", "website builder"],
  authors: [{ name: "Kodo Agency" }],
  creator: "Kodo Agency",
  publisher: "Kodo Agency",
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
    url: "https://kodo.build",
    siteName: "Kodo Agency",
    title: "Kodo — Websites built faster with us",
    description: "We build high-performing Webflow & React websites from your Figma designs — on time, every time.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kodo Agency - Webflow & React Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kodo — Websites built faster with us",
    description: "We build high-performing Webflow & React websites from your Figma designs — on time, every time.",
    creator: "@kodoagency",
    images: ["/og-image.png"],
  },
  verification: {
    google: "google-site-verification-code",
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
      <body className="overflow-x-hidden">{children}</body>
    </html>
  );
}
