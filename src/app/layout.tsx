import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_META } from "@/data/site-content";
import { ThemeMoodProvider } from "@/context/ThemeMoodContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ColorTrailCursor from "@/components/ColorTrailCursor";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.url),
  title: {
    default: SITE_META.title,
    template: "%s | Chromafolks & Co",
  },
  description: SITE_META.description,
  keywords: SITE_META.keywords,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_META.url,
    siteName: SITE_META.name,
    title: SITE_META.title,
    description: SITE_META.description,
    images: [
      {
        url: "/brand/hummingbird.png",
        width: 800,
        height: 600,
        alt: "Chromafolks & Co Hummingbird",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.title,
    description: SITE_META.description,
    images: ["/brand/hummingbird.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f5f7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DesignAgency",
    name: SITE_META.name,
    url: SITE_META.url,
    description: SITE_META.description,
    slogan: SITE_META.tagline,
    email: SITE_META.email,
  };

  return (
    <html lang="en" data-mood="default">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-zinc-900 selection:text-white">
        <ThemeMoodProvider>
          <ColorTrailCursor />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeMoodProvider>
      </body>
    </html>
  );
}
