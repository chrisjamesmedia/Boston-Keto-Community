import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const title = "Boston Keto Community | Keto & Metabolic Therapies in Greater Boston";
const description =
  "A Greater Boston and online hub for keto and metabolic therapies: local meals and dining, community dinners, upcoming events, and a public resource directory.";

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
        <SiteFooter />
      </body>
    </html>
  );
}
