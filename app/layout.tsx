import type { Metadata, Viewport } from "next";
import { portfolio } from "@/lib/portfolio";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const profileStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolio.name,
  jobTitle: portfolio.title,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  sameAs: [portfolio.github, portfolio.linkedin, portfolio.instagram, portfolio.youtube],
  ...(siteUrl ? { url: siteUrl } : {}),
};

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  ...(siteUrl ? { alternates: { canonical: siteUrl } } : {}),
  title: {
    default: "Vishwas T R — Computer Science Student & Developer",
    template: "%s | Vishwas T R",
  },
  description:
    "Portfolio of Vishwas T R, a computer science engineering student interested in AI, software development and automation.",
  applicationName: "Vishwas T R Portfolio",
  openGraph: {
    type: "website",
    ...(siteUrl ? { url: siteUrl } : {}),
    title: "Vishwas T R — Computer Science Student & Developer",
    description:
      "AI, software development and automation projects from Bengaluru, India.",
    siteName: "Vishwas T R",
    images: [
      {
        url: portfolio.portrait,
        width: 768,
        height: 1024,
        alt: "Portrait of Vishwas T R",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishwas T R — Computer Science Student & Developer",
    description:
      "AI, software development and automation projects from Bengaluru, India.",
    images: [portfolio.portrait],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0d12",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="theme-dark">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(profileStructuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
