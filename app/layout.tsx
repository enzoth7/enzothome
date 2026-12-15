import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import ScrollReveal from "@/components/ScrollReveal";
import AttributionCapture from "@/components/AttributionCapture";
import { LanguageProvider } from "@/src/context/LanguageContext";
import { requestSiteLanguage } from "@/src/lib/request-site-language";
import { INSTAGRAM_URL, SITE_URL } from "@/src/constants/seo";
import { BUSINESS_ID, PERSON_ID, SHARE_IMAGE, WEBSITE_ID } from "@/src/lib/seo";
import "./globals.css";


const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const SEO_DESCRIPTION =
  "Soy Enzo Thome y ayudo a que tu negocio funcione sin que todo dependa de vos: sistemas internos, tableros y webs a medida. Desde Uruguay, con casos reales.";

/* Perfiles verificados de Enzo: van en el schema de la persona y del negocio. */
const PROFILES = [
  INSTAGRAM_URL,
  "https://www.linkedin.com/in/enzothome/",
  "https://github.com/enzoth7",
  "https://es.fiverr.com/enzoth98",
];


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Enzo Thome | Sistemas internos, datos y desarrollo web",
    template: "%s | Enzo Thome",
  },
  description: SEO_DESCRIPTION,
  applicationName: "Enzo Thome",
  authors: [{ name: "Enzo Thome", url: SITE_URL }],
  creator: "Enzo Thome",
  publisher: "Enzo Thome",
  category: "Technology consulting",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  keywords: [
    "Enzo Thome",
    "sistemas de gestión a medida",
    "paneles internos para empresas",
    "centralización de datos empresariales",
    "dashboards operativos",
    "desarrollo web para empresas",
    "Uruguay",
    "Enzo Thome Uruguay",
    "sistemas internos Uruguay",
    "dashboards Uruguay",
  ],
  openGraph: {
    title: "Enzo Thome | Sistemas internos, datos y desarrollo web",
    description: SEO_DESCRIPTION,
    url: SITE_URL,
    siteName: "Enzo Thome",
    locale: "es_UY",
    type: "website",
    images: [SHARE_IMAGE.es],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enzo Thome | Sistemas internos, datos y desarrollo web",
    description: SEO_DESCRIPTION,
    images: [SHARE_IMAGE.es],
  },
  /* La canonical va en cada página: puesta acá se heredaba y mandaba todo a la home. */
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialLanguage = await requestSiteLanguage();

  return (
    <html lang={initialLanguage}>
      <head>
        {/* Google Analytics (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-FB5W87CZBB"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-FB5W87CZBB');
          `}
        </Script>
      </head>
      <body className={`${plexSans.variable} antialiased`}>
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[200] -translate-y-24 bg-[#FAF9F6] px-4 py-3 font-semibold text-[#0F172A] transition focus:translate-y-0 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#0F172A]"
        >
          Ir al contenido
        </a>
        <LanguageProvider initialLanguage={initialLanguage}>{children}</LanguageProvider>
        <ScrollReveal />
        <AttributionCapture />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": PERSON_ID,
                  name: "Enzo Thome",
                  jobTitle: "Consultor y desarrollador de sistemas",
                  url: SITE_URL,
                  image: `${SITE_URL}/about/enzo-retrato-nitido.webp`,
                  email: "mailto:enzothome1@gmail.com",
                  description: SEO_DESCRIPTION,
                  address: {
                    "@type": "PostalAddress",
                    addressCountry: "UY",
                    addressLocality: "Montevideo",
                  },
                  knowsLanguage: ["es", "en"],
                  knowsAbout: [
                    "Sistemas internos",
                    "Paneles de gestión",
                    "Centralización de datos",
                    "Análisis de datos",
                    "Desarrollo web",
                    "Integración de sistemas",
                  ],
                  worksFor: { "@type": "Organization", name: "Polarist", url: "https://polaristclub.com" },
                  alumniOf: { "@type": "EducationalOrganization", name: "UTU" },
                  sameAs: PROFILES,
                },
                {
                  "@type": "ProfessionalService",
                  "@id": BUSINESS_ID,
                  description: SEO_DESCRIPTION,
                  name: "Enzo Thome",
                  url: SITE_URL,
                  logo: `${SITE_URL}/icon-512.png`,
                  image: `${SITE_URL}${SHARE_IMAGE.es.url}`,
                  founder: { "@id": PERSON_ID },
                  address: { "@type": "PostalAddress", addressCountry: "UY", addressLocality: "Montevideo" },
                  sameAs: PROFILES,
                  areaServed: [
                    { "@type": "Country", name: "Uruguay" },
                    { "@type": "Place", name: "International" },
                  ],
                  contactPoint: {
                    "@type": "ContactPoint",
                    email: "enzothome1@gmail.com",
                    contactType: "sales",
                    availableLanguage: ["Spanish", "English"],
                  },
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Servicios de sistemas, datos y desarrollo web",
                    itemListElement: [
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Sistemas internos y control operativo",
                          url: `${SITE_URL}/servicios/sistemas-internos`,
                        },
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Datos y tableros de gestión",
                          url: `${SITE_URL}/servicios/datos-y-tableros-de-gestion`,
                        },
                      },
                      {
                        "@type": "Offer",
                        itemOffered: {
                          "@type": "Service",
                          name: "Sitios web y portales conectados",
                          url: `${SITE_URL}/servicios/sitios-web-para-empresas`,
                        },
                      },
                    ],
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": WEBSITE_ID,
                  name: "Enzo Thome",
                  url: SITE_URL,
                  description: SEO_DESCRIPTION,
                  inLanguage: ["es", "en"],
                  publisher: { "@id": BUSINESS_ID },
                }
              ],
            })
          }}
        />
      </body>


    </html>
  );
}
