import type { Metadata } from "next";
import { Quicksand, Nunito } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "../components/chrome/SiteChrome";
import { brand } from "../lib/content";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const siteUrl = "https://vivaciouseventplanner.online";
const title = `${brand.name} | Wedding Decor, Nikkah, Mehndi & Parties`;
const description =
  "Wedding decor, Nikkah ceremony, Mehndi events, birthday parties and more — based in Pakistan & Canada. Soft florals, sparkly lights, and stages that feel like a fairytale.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${brand.name}`,
  },
  description,
  keywords: [
    "Vivacious Event Planner",
    "wedding decor",
    "Nikkah ceremony",
    "Mehndi event",
    "birthday parties",
    "event planner Pakistan",
    "event planner Canada",
    "Lahore events",
  ],
  authors: [{ name: brand.name }],
  creator: brand.name,
  icons: {
    icon: [{ url: "/images/favicon.png", type: "image/png" }],
    apple: [{ url: "/images/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: brand.name,
    title,
    description,
    images: [
      {
        url: "https://vivaciouseventplanner.online/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${brand.name} — Wedding Decor | Nikkah | Mehndi | Birthday Parties`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://vivaciouseventplanner.online/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${quicksand.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full page-shell font-body">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
