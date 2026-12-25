import type { Metadata } from "next";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const title = "Boston Keto Community | Keto & Metabolic Therapies in Greater Boston";
const description =
  "A Greater Boston and online hub for keto and metabolic therapies: a shared-chef meal-prep collective with weekly pickup in Somerville, community events, a public resource directory, and coaching.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s`,
  },
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: { title, description, url: siteUrl, siteName, type: "website", locale: "en_US" },
  twitter: { card: "summary", title, description },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": siteUrl + "/#organization",
      name: siteName,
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
      url: siteUrl + "/meals",
      description: "A founding-member collective for chef-prepared ketogenic meals, weekly pickup in Somerville, delivery by arrangement and optional community dinners.",
    },
    {
      "@type": "WebSite",
      "@id": siteUrl + "/#website",
      name: siteName,
      url: siteUrl,
      description,
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      </head>
      <body>
        <SiteHeader />
        {children}
        <NewsletterSignup />
        <SiteFooter />
      </body>
    </html>
  );
}
