import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://signalforge.idc.io"),
  title: "Signal Forge — Opportunity Radar | Sentinel Suite by IDC",
  description:
    "Signal Forge surfaces deals, trends, and signals before mainstream detection. Part of the Sentinel Intelligence & Data Systems suite by Island Development Crew.",
  keywords: [
    "signal intelligence",
    "opportunity radar",
    "market signals",
    "deal detection",
    "competitive intelligence",
    "AI signals",
    "IDC",
    "Island Development Crew",
    "Sentinel suite",
  ],
  authors: [{ name: "Island Development Crew LLC" }],
  creator: "Island Development Crew LLC",
  publisher: "Island Development Crew LLC",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://signalforge.idc.io",
    siteName: "Signal Forge",
    title: "Signal Forge — Opportunity Radar | Sentinel Suite",
    description:
      "Surfaces deals, trends, and signals before mainstream detection. Intelligence infrastructure by Island Development Crew.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Signal Forge — Opportunity Radar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Signal Forge — Opportunity Radar",
    description:
      "Surfaces deals, trends, and signals before mainstream detection.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0f] text-[#f5f5f0]`}
      >
        {children}
      </body>
    </html>
  );
}
