import type { Metadata, Viewport } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import { CampaignRef } from "@/components/CampaignRef";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  creator: siteConfig.name,
  publisher: siteConfig.parentEntity,
  category: "Property maintenance and technical facility services",
  alternates: { canonical: "/" },
  keywords: [
    "property maintenance Uyo",
    "facility maintenance Akwa Ibom",
    "electrical wiring Uyo",
    "generator servicing Uyo",
    "solar and inverter installation Uyo",
    "AC repair and HVAC Uyo",
    "metal fabrication generator house Uyo",
    "Kan Powers Property Maintenance Agency",
  ],
  formatDetection: { email: false, address: false, telephone: false },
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
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title: "Kan Powers Property Maintenance Agency | Technical & Facility Services in Uyo",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Kan Powers Property Maintenance Agency | Technical & Facility Services in Uyo",
    description: siteConfig.description,
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B2545",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${openSans.variable}`}>
      <body className="bg-white text-[#0B2545] antialiased selection:bg-[#D4A017] selection:text-[#0B2545]">
        {children}
        <CampaignRef />
      </body>
    </html>
  );
}
