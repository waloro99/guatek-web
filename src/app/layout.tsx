import type { Metadata, Viewport } from "next";
import "./globals.css";
import { giftrank } from "@/constants/giftrank";
import { siteConfig } from "@/constants/site";

/**
 * Metadata principal del sitio.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "GuaTek | Soluciones tecnológicas en Guatemala",
    template: "%s | GuaTek",
  },
  description:
    "GuaTek crea páginas web, tiendas en línea, automatizaciones, dashboards, reportes y sistemas a la medida para empresas, negocios y marcas personales en Guatemala.",
  keywords: [
    "GuaTek",
    "Guatek Guatemala",
    "GuaTek GT",
    "páginas web Guatemala",
    "tiendas en línea Guatemala",
    "ecommerce Guatemala",
    "automatizaciones Guatemala",
    "dashboards Guatemala",
    "Power BI Guatemala",
    "sistemas a medida Guatemala",
    "soluciones tecnológicas Guatemala",
    "laptops Guatemala",
    "GiftRank",
    "GiftRank GuaTek",
    "app de regalos Guatemala",
  ],
  authors: [{ name: "GuaTek" }],
  creator: "GuaTek",
  publisher: "GuaTek",
  openGraph: {
    title: "GuaTek | Soluciones tecnológicas en Guatemala",
    description:
      "Páginas web, tiendas en línea, automatizaciones, dashboards y sistemas a la medida para empresas, negocios y marcas personales.",
    url: siteConfig.url,
    siteName: "GuaTek",
    locale: "es_GT",
    type: "website",
    images: [
      {
        url: "/og-guatek.png",
        width: 1200,
        height: 630,
        alt: "GuaTek — Soluciones tecnológicas para negocios en Guatemala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GuaTek | Soluciones tecnológicas en Guatemala",
    description:
      "Páginas web, tiendas en línea, automatizaciones, dashboards y sistemas a la medida para empresas, negocios y marcas personales.",
    images: ["/og-guatek.png"],
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

/**
 * Configuración de viewport y color de barra del navegador.
 */
export const viewport: Viewport = {
  themeColor: "#06142B",
};

/**
 * Datos estructurados para buscadores (Organization + servicios ofrecidos).
 */
const organizationData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteConfig.url}/#organizacion`,
  name: siteConfig.name,
  url: siteConfig.url,
  image: `${siteConfig.url}/og-guatek.png`,
  logo: `${siteConfig.url}/logos/logo-guatek.png`,
  description: siteConfig.description,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  priceRange: "$$",
  areaServed: {
    "@type": "Country",
    name: "Guatemala",
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "GT",
  },
  sameAs: [siteConfig.socials.facebook, siteConfig.socials.instagram],
  owns: {
    "@type": "SoftwareApplication",
    "@id": `${giftrank.url}#app`,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de GuaTek",
    itemListElement: [
      "Páginas web profesionales",
      "Tiendas en línea / E-commerce",
      "Sistemas a medida",
      "Automatización de procesos",
      "Dashboards y reportes",
      "Venta de equipo de cómputo",
    ].map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service,
      },
    })),
  },
};

/**
 * Datos estructurados de GiftRank, declarando a GuaTek como su creador.
 */
const applicationData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${giftrank.url}#app`,
  name: giftrank.name,
  url: giftrank.url,
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web",
  inLanguage: "es-GT",
  description: giftrank.description,
  author: { "@id": `${siteConfig.url}/#organizacion` },
  creator: { "@id": `${siteConfig.url}/#organizacion` },
  publisher: { "@id": `${siteConfig.url}/#organizacion` },
  provider: { "@id": `${siteConfig.url}/#organizacion` },
  isAccessibleForFree: true,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "GTQ",
  },
};

/**
 * Layout raíz de la aplicación.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-GT">
      <body>
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(applicationData) }}
        />
      </body>
    </html>
  );
}
