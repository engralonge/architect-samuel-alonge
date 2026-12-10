import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { company, contactDetails, services, shareImage } from "@/data/site";
import { deploymentRobots, pageMetadata, siteTitle, siteUrl } from "@/lib/metadata";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-display" });

export const metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Crystal Stairs Ltd",
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
  ...pageMetadata(siteTitle, "Crystal Stairs Ltd is an Abuja architecture, project management and procurement consultancy for worship, public, healthcare, commercial and residential buildings.", "/"),
  robots: deploymentRobots()
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${siteUrl}/#organization`,
  name: company.name,
  legalName: company.legalName,
  description: "Architecture, project management and procurement consultancy in Abuja, Nigeria.",
  url: siteUrl,
  logo: new URL("/images/crystal-stairs-logo.png", siteUrl).href,
  image: new URL(shareImage.src, siteUrl).href,
  foundingDate: company.established,
  email: contactDetails.email,
  telephone: contactDetails.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "1 Audu Ogbe Street, Off Mike Akhigbe Way",
    addressLocality: "Jabi District, Abuja",
    addressRegion: "FCT",
    postalCode: "900108",
    addressCountry: "NG"
  },
  areaServed: "Nigeria",
  contactPoint: contactDetails.phones.map((phone) => ({ "@type": "ContactPoint", telephone: phone.href, contactType: "customer service", areaServed: "NG" })),
  employee: { "@type": "Person", name: "Samuel Akins Alonge", jobTitle: "Practice Lead" },
  sameAs: ["https://www.instagram.com/crystalstairs_ltd/"],
  knowsAbout: services.map((service) => service.title)
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-NG" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="bg-accl-paper font-sans text-accl-ink antialiased">
        <a href="#main-content" className="fixed left-4 top-4 z-[60] -translate-y-24 bg-white px-5 py-3 text-accl-ink focus:translate-y-0">Skip to content</a>
        <Header />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
