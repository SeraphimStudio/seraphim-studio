import type { Metadata, Viewport } from "next";
import { Cinzel, Alegreya_Sans } from "next/font/google";
import { STUDIO_TAGLINE } from "@/data/games";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
});

const alegreyaSans = Alegreya_Sans({
  weight: ["400", "500", "700"],
  variable: "--font-alegreya-sans",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#04063A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const siteTitle = `Seraphim Studio — ${STUDIO_TAGLINE}`;
const siteDescription =
  "Seraphim Studio is an independent game studio making browser games. Play our latest release, OrbBinder, along with Below the Blue and Break Out free online.";

export const metadata: Metadata = {
  metadataBase: new URL("https://seraphimstudio.in"),
  title: {
    default: siteTitle,
    template: "%s | Seraphim Studio",
  },
  description: siteDescription,
  alternates: {
    canonical: "https://seraphimstudio.in/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "https://seraphimstudio.in/",
    siteName: "Seraphim Studio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${siteTitle} Independent browser games.`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og-image.png",
        alt: `${siteTitle} Independent browser games.`,
      },
    ],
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
      className={`${cinzel.variable} ${alegreyaSans.variable} h-full dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased selection:bg-magenta/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
