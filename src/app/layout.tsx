import type { Metadata } from "next";
import { Bricolage_Grotesque, Source_Serif_4, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const siteUrl = "https://haihuistorage.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Haihui Storage — Luggage storage in your city",
    template: "%s · Haihui Storage",
  },
  description:
    "Haihui Storage lets travelers drop bags at trusted local shops and hostels near train stations and city centers — book online, scan a QR, go explore.",
  keywords: [
    "luggage storage",
    "bagaje",
    "depozitare bagaje",
    "luggage storage Brasov",
    "luggage storage Bucharest",
    "luggage storage Timisoara",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Haihui Storage",
    title: "Haihui Storage — Luggage storage in your city",
    description:
      "Drop your bags at a trusted local shop near you — book online, scan a QR, go explore.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Haihui Storage",
    description:
      "Drop your bags at a trusted local shop near you — book online, scan a QR, go explore.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FCFBF9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${sourceSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
