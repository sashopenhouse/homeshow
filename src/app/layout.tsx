import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import "leaflet/dist/leaflet.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
});

// Absolute base for every URL-based metadata field. Without this, Next resolves
// og:image and twitter:image relatively and link previews break off-site.
// Override per environment with NEXT_PUBLIC_SITE_URL (e.g. a preview deploy).
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.homeshowatnexuscenter.com";

const SHARE_DESCRIPTION =
  "Central New York's largest showcase of home improvement products and services. April 24 and 25, 2027 at the Utica University Nexus Center.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Home Show at Nexus Center",
  description: "The official website for the Home Show at Nexus Center.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Home Show at Nexus Center",
    title: "Home Show at Nexus Center",
    description: SHARE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Home Show at Nexus Center",
    description: SHARE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
