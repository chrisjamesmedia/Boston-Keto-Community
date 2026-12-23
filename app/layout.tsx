import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://boston-keto-community.cjd15.chatgpt.site";
const title = "Boston Keto Community | Keto Meal Prep in Somerville, MA";
const description = "Join a Greater Boston keto meal prep collective with a shared private chef, weekly pickup in Somerville, delivery by arrangement, and optional community dinners. Target price under $20 per meal.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: { title, description, url: siteUrl, siteName: "Boston Keto Community", type: "website", locale: "en_US" },
  twitter: { card: "summary", title, description },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": siteUrl + "/#organization",
      name: "Boston Keto Community",
      url: siteUrl,
      description,
      areaServed: { "@type": "AdministrativeArea", name: "Greater Boston, Massachusetts" },
      founder: { "@type": "Person", name: "Chris James", url: "https://chrisjames.co" },
    },
    {
      "@type": "Service",
      "@id": siteUrl + "/#meal-prep",
      name: "Shared chef ketogenic meal prep",
      serviceType: "Ketogenic meal preparation and community dinners",
      provider: { "@id": siteUrl + "/#organization" },
      areaServed: [
        { "@type": "City", name: "Somerville, Massachusetts" },
        { "@type": "AdministrativeArea", name: "Greater Boston, Massachusetts" },
      ],
      url: siteUrl,
      description: "A founding-member collective for chef-prepared ketogenic meals, weekly pickup in Somerville, delivery by arrangement and optional community dinners.",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} /></head><body>{children}</body></html>;
}
