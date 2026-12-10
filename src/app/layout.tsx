import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Silkscreen } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const silkscreen = Silkscreen({
  weight: ["400", "700"],
  variable: "--font-pixel",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#090a0f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://seraphimstudio.in"),
  title: {
    default: "Seraphim Studio — From nothing, to Something.",
    template: "%s | Seraphim Studio",
  },
  description:
    "Seraphim Studio is an independent game studio making small browser games. Play Below the Blue and Break Out free on itch.io.",
  alternates: {
    canonical: "https://seraphimstudio.in/",
  },
  openGraph: {
    title: "Seraphim Studio — From nothing, to Something.",
    description:
      "Seraphim Studio is an independent game studio making small browser games. Play Below the Blue and Break Out free on itch.io.",
    url: "https://seraphimstudio.in/",
    siteName: "Seraphim Studio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Seraphim Studio — From nothing, to Something. Independent browser games on itch.io.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Seraphim Studio — From nothing, to Something.",
    description:
      "Seraphim Studio is an independent game studio making small browser games. Play Below the Blue and Break Out free on itch.io.",
    images: [
      {
        url: "/og-image.png",
        alt: "Seraphim Studio — From nothing, to Something. Independent browser games on itch.io.",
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
      className={`${geistSans.variable} ${geistMono.variable} ${silkscreen.variable} h-full dark`}
    >
      <body className="min-h-full flex flex-col bg-[#090a0f] text-[#f4f4f5] antialiased selection:bg-[#f55fff]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
