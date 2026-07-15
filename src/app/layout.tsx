import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.kanpowers.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Kan Powers Maintenance Services | Akwa Ibom", template: "%s | Kan Powers" },
  description: "Reliable property maintenance, repairs, preventive servicing and facility support in Akwa Ibom State, Nigeria.",
  applicationName: "Kan Powers Maintenance Services",
  alternates: { canonical: "/" },
  keywords: ["property maintenance Akwa Ibom", "facility maintenance Nigeria", "electrical repairs", "plumbing services", "generator maintenance", "air conditioning maintenance"],
  openGraph: { type: "website", locale: "en_NG", url: "/", siteName: "Kan Powers Maintenance Services", title: "Reliable property maintenance in Akwa Ibom", description: "Repairs, preventive maintenance and facility support for estates, organisations and commercial properties.", images: [{ url: "/images/kpms-electrical-maintenance-v2.png", width: 942, height: 1675, alt: "Nigerian electrical maintenance technician at work" }] },
  twitter: { card: "summary_large_image", title: "Kan Powers Maintenance Services", description: "Reliable maintenance. Professional service. Lasting results.", images: ["/images/kpms-electrical-maintenance-v2.png"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#20231f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
