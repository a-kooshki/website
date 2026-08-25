import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "A-Kooshki | Premium Natural Stone Manufacturer & Exporter",
  description: "World-class natural stone quarrying, processing, and international export. Premium marble, travertine, granite, limestone, and onyx for architectural projects worldwide.",
  keywords: [
    "Natural Stone",
    "Marble",
    "Travertine",
    "Granite",
    "Limestone",
    "Onyx",
    "Stone Manufacturer",
    "Stone Quarry",
    "Natural Stone Supplier",
    "Natural Stone Exporter",
    "Architectural Stone",
    "Premium Stone",
    "Iranian Natural Stone",
  ],
  authors: [{ name: "A-Kooshki" }],
  openGraph: {
    title: "A-Kooshki | Premium Natural Stone Manufacturer & Exporter",
    description: "World-class natural stone quarrying, processing, and international export.",
    url: "https://akooshki.com",
    siteName: "A-Kooshki",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "A-Kooshki Premium Natural Stone",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "A-Kooshki | Premium Natural Stone Manufacturer & Exporter",
    description: "World-class natural stone quarrying, processing, and international export.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://akooshki.com',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0a0a0a',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Preconnect to external resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Favicon */}
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        
        {/* Apple Touch Icon */}
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        
        {/* Manifest */}
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="min-h-screen flex flex-col bg-stone-900 text-stone-100">
        {children}
      </body>
    </html>
  );
}
