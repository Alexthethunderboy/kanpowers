import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: "%s | Kan Powers Ventures" },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Property maintenance and facility services",
  alternates: { canonical: "/" },
  keywords: ["property maintenance Nigeria", "facility maintenance Nigeria", "electrical repairs", "plumbing services", "generator maintenance", "air conditioning maintenance"],
  formatDetection: { email: false, address: false, telephone: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: { type: "website", locale: siteConfig.locale, url: "/", siteName: siteConfig.name, title: "Reliable property maintenance across Nigeria | Kan Powers Ventures", description: siteConfig.description },
  twitter: { card: "summary_large_image", title: "Reliable property maintenance across Nigeria | Kan Powers Ventures", description: siteConfig.description },
  icons: { icon: [{ url: "/icon.png", type: "image/png" }], apple: [{ url: "/apple-icon.png", type: "image/png" }] },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#20231f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
