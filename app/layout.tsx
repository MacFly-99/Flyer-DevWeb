import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Share_Tech_Mono } from "next/font/google";
import "./globals.css";
import { defaultFlyerData } from "@/lib/flyerData";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const shareTechMono = Share_Tech_Mono({
  variable: "--font-share-tech-mono",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = `https://${defaultFlyerData.contact.website}`;

// Viewport pour le mobile
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0f",
};

// Métadonnées SEO enrichies
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Matteo Dev-Web | Développeur Web Full Stack Freelance",
    template: "%s | Matteo Dev-Web",
  },
  description:
    "Développeur web full stack freelance : sites vitrines, applications web et maintenance. Performance, sécurité et accessibilité. Réponse sous 24h.",
  // Icônes et manifest placés dans /public
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  authors: [{ name: "Matteo Dev-Web" }],
  creator: "Matteo Dev-Web",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: "Matteo Dev-Web",
    title: "Matteo Dev-Web | Développeur Web Full Stack",
    description:
      "Transformez vos idées en applications web modernes et sécurisées. Découvrez mes offres et contactez-moi.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Matteo Dev-Web | Développeur Web Full Stack",
    description:
      "Transformez vos idées en applications web modernes et sécurisées.",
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
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body
        className={`${spaceGrotesk.variable} ${shareTechMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
