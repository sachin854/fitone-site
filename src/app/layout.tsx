import type { Metadata, Viewport } from "next";
import { Header, Footer, MotionEffects } from "@/components/site";
import { site } from "@/config/site";
import "./globals.css";
import "./premium.css";

export const metadata: Metadata = {
  metadataBase: site.domain ? new URL(`https://${site.domain}`) : undefined,
  title: { default: "FITZONE FITNESS — The Human Performance Experience", template: "%s | FITZONE FITNESS" },
  description: site.description,
  applicationName: "FITZONE FITNESS",
  openGraph: { type: "website", siteName: "FITZONE FITNESS", title: "FITZONE FITNESS — The Human Performance Experience", description: site.description, images: site.domain ? ["/og-image.svg"] : undefined },
  twitter: { card: "summary_large_image", title: "FITZONE FITNESS — The Human Performance Experience", description: site.description, images: site.domain ? ["/og-image.svg"] : undefined },
  alternates: site.domain ? { canonical: `https://${site.domain}` } : undefined,
  robots: { index: Boolean(site.domain), follow: Boolean(site.domain) },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#060707" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = { "@context": "https://schema.org", "@type": "HealthClub", name: site.name, description: site.description, url: site.domain ? `https://${site.domain}` : undefined, telephone: site.phone || undefined, email: site.email || undefined, address: site.address ? { "@type": "PostalAddress", streetAddress: site.address, addressLocality: site.city || undefined } : undefined, openingHoursSpecification: site.hours.length ? site.hours.map((item) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: item.days, opens: item.opens, closes: item.closes })) : undefined };
  return <html lang="en-IN"><body><MotionEffects /><a className="skip-link" href="#main-content">Skip to content</a><Header />{children}<Footer /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></body></html>;
}
