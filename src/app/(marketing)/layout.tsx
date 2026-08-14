import type { Metadata } from "next";
import { Bricolage_Grotesque, Source_Serif_4, JetBrains_Mono } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import "../globals.css";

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

const siteUrl = "https://www.haihuistorage.ro";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Haihui Storage · lasă bagajul, du-te haihui",
    template: "%s · Haihui Storage",
  },
  description:
    "Lași bagajul la un magazin de încredere din centru sau de lângă gară și pleci să explorezi orașul liber. În curând în România.",
  keywords: [
    "depozitare bagaje",
    "bagaje gara",
    "bagaje Brasov",
    "bagaje Bucuresti",
    "bagaje Timisoara",
  ],
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: siteUrl,
    siteName: "Haihui Storage",
    title: "Haihui Storage · lasă bagajul, du-te haihui",
    description:
      "Lași bagajul la un magazin de încredere și pleci să explorezi orașul liber. În curând în România.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Haihui Storage",
    description:
      "Lași bagajul la un magazin de încredere și pleci să explorezi orașul liber. În curând în România.",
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
      lang="ro"
      className={`${bricolage.variable} ${sourceSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
