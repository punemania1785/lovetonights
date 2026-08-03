import type { Metadata, Viewport } from "next";
import { Nunito, Playfair_Display } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import JsonLd from "@/components/JsonLd";
import { siteConfig } from "@/data/site";
import { localBusinessSchema, websiteSchema } from "@/lib/seo";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
  preload: true,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0f",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `Bangalore Call Girls | ₹3,000/Hr | Escort Service Bangalore | ${siteConfig.name}`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Book Bangalore's finest verified call girls from ₹3,000/hr. Discreet escort service with 500+ real profiles. Available 24/7 across Koramangala, Indiranagar, Whitefield & all Bangalore areas. Call +91-9202124850.",
  keywords: [
    "Bangalore Call Girls",
    "Escort Service Bangalore",
    "Call Girls in Bangalore",
    "Love To Nights",
    "Bangalore Escorts",
    "VIP Call Girls Bangalore",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  applicationName: siteConfig.name,
  alternates: { canonical: siteConfig.url },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `Bangalore Call Girls | Escort Service Bangalore | ${siteConfig.name}`,
    description:
      "Verified Bangalore call girls from ₹3,000/hr. 8+ years trusted, 500+ profiles, complete privacy. Call +91-9202124850.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Bangalore Call Girls | ${siteConfig.name}`,
    description: "Verified escort service Bangalore from ₹3,000/hr. Book 24/7 on +91-9202124850.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "BO5X9mCuE2INISlpZtXoxXO2oyMiEU2KpuFeqhswvKs",
  },
  category: "adult companionship",
  formatDetection: {
    telephone: true,
    email: true,
    address: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <head>
        <meta
          name="google-site-verification"
          content="BO5X9mCuE2INISlpZtXoxXO2oyMiEU2KpuFeqhswvKs"
        />
      </head>
      <body className={`${nunito.variable} ${playfair.variable} font-sans antialiased`}>
        <JsonLd data={[localBusinessSchema(), websiteSchema()]} />
        <Header />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
