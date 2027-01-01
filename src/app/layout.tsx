import type { Metadata, Viewport } from "next";

import {
  Source_Sans_3,
  Source_Serif_4,
} from "next/font/google";

import Script from "next/script";
import { Suspense } from "react";

import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GlobalScrollConfig from "@/components/GlobalScrollConfig";
import AiChatBox from "@/components/AiChatBox";
import DiscoveryPrompts from "@/components/DiscoveryPrompts";

// =========================================================
// GLOBAL FONT CONFIGURATION
// =========================================================

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-bdi-sans",
  display: "swap",
  preload: true,
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-bdi-serif",
  display: "swap",
  preload: true,
});

// =========================================================
// GLOBAL SITE CONFIGURATION
// =========================================================

const siteUrl = "https://mx2bdi.com";

const siteName =
  "Bauchi State Development Initiative";

const siteTitle =
  "BDI | Bauchi State Development Initiative";

const description =
  "Explore Bauchi State's economic development, investment opportunities, jobs, events, business insights, research and community development initiatives through BDI.";

const organizationDescription =
  "The Bauchi State Development Initiative (BDI) is an independent development and opportunity platform committed to advancing the economic, social, technological and human potential of Bauchi State, Nigeria. BDI connects individuals, businesses, investors, communities, institutions and development partners through research, investment facilitation, employment opportunities, enterprise development, events, humanitarian collaboration and strategic partnerships.";

const logoUrl = `${siteUrl}/icon.png`;

const ogImage = `${siteUrl}/icon.png`;

const contactEmail =
  "info.bdi.invest@gmail.com";

const socialLinks = {
  x: "https://x.com/bdi_investNGR",

  linkedin:
    "https://www.linkedin.com/company/bauchi-development-initiative-bdi/",

  youtube:
    "https://youtube.com/@BDI.investNGR",

  whatsappChannel:
    "https://whatsapp.com/channel/0029Vb8adqE3AzNK07hD0X3q",
};

// =========================================================
// GOOGLE ANALYTICS CONFIGURATION
// =========================================================

const analyticsId =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ||
  "G-9X11EKBXN0";

const analyticsEnabled =
  /^G-[A-Z0-9]+$/.test(analyticsId);

// =========================================================
// GOOGLE ADSENSE CONFIGURATION
// Advertising remains disabled until explicitly enabled.
// =========================================================

const adsenseClient =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "";

const validAdsenseClient =
  /^ca-pub-\d+$/.test(adsenseClient);

const advertisingEnabled =
  process.env.NEXT_PUBLIC_ADS_ENABLED === "true" &&
  validAdsenseClient;

// =========================================================
// VIEWPORT AND BROWSER THEME
// =========================================================

export const viewport: Viewport = {
  width: "device-width",

  initialScale: 1,

  themeColor: "#0F4C3A",

  colorScheme: "light",
};

// =========================================================
// GLOBAL SEO METADATA
// =========================================================

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteTitle,
    template: "%s | BDI",
  },

  description,

  applicationName: siteName,

  // =======================================================
  // WEBSITE DISCOVERY
  // =======================================================

  keywords: [
    // Institutional identity

    "Bauchi State",
    "Bauchi State Development Initiative",
    "Bauchi Development Initiative",
    "BDI Bauchi",
    "Bauchi Nigeria",

    // Economic development

    "Bauchi economic development",
    "Bauchi State economy",
    "Bauchi economic growth",
    "Economic development Northern Nigeria",
    "Sustainable development Nigeria",
    "Bauchi economic intelligence",

    // Investments

    "Bauchi investment opportunities",
    "Investment in Bauchi State",
    "Bauchi investment map",
    "Bauchi investment research",
    "Bauchi development projects",
    "Bauchi infrastructure development",

    // Employment

    "Jobs in Bauchi",
    "Bauchi jobs",
    "Bauchi vacancies",
    "Bauchi employment opportunities",
    "Careers in Bauchi",
    "Job opportunities in Nigeria",
    "Inclusive employment",
    "Disability inclusive jobs",
    "Employment for persons with disabilities",

    // Events

    "Events in Bauchi",
    "Bauchi events calendar",
    "Upcoming events in Bauchi",
    "Bauchi conferences",
    "Bauchi cultural events",
    "Bauchi business events",
    "Bauchi community events",

    // Information and research

    "Bauchi news",
    "Bauchi news and insights",
    "Bauchi State research",
    "Bauchi public policy",
    "Bauchi development reports",
    "Bauchi business insights",

    // Enterprise

    "Bauchi business opportunities",
    "Bauchi enterprise development",
    "Bauchi entrepreneurship",
    "Bauchi small businesses",
    "Made in Bauchi",
    "Business development Nigeria",

    // Strategic sectors

    "Bauchi agriculture",
    "Bauchi tourism",
    "Bauchi energy",
    "Bauchi solid minerals",
    "Bauchi innovation",
    "Bauchi digital economy",

    // Human and social development

    "Bauchi human capital development",
    "Humanitarian development Bauchi",
    "Disability inclusion Bauchi",
    "Women and girls empowerment",
    "Community development Bauchi",
    "ELI7 Foundation",
    "FindOneCampus",

    // Partnerships and advertising

    "Advertising in Bauchi",
    "Bauchi business advertising",
    "Bauchi event promotion",
    "Strategic partnerships Nigeria",
    "Public private partnerships Bauchi",
  ],

  authors: [
    {
      name: siteName,
      url: siteUrl,
    },
  ],

  creator: siteName,

  publisher: siteName,

  category: "Development and Opportunities",

  classification:
    "Economic Development, Investment, Employment, Events, Research, Enterprise and Community Development",

  // =======================================================
  // OPEN GRAPH
  // WhatsApp, LinkedIn, Facebook and other platforms
  // =======================================================

  openGraph: {
    title: siteTitle,

    description,

    siteName,

    locale: "en_NG",

    type: "website",

    images: [
      {
        url: ogImage,
        alt: "Bauchi State Development Initiative — BDI",
      },
    ],
  },

  // =======================================================
  // X / TWITTER
  // =======================================================

  twitter: {
    card: "summary",

    site: "@bdi_investNGR",

    creator: "@bdi_investNGR",

    title: siteTitle,

    description,

    images: [ogImage],
  },

  // =======================================================
  // SEARCH ENGINE INDEXING
  // =======================================================

  robots: {
    index: true,

    follow: true,

    googleBot: {
      index: true,

      follow: true,

      "max-video-preview": -1,

      "max-image-preview": "large",

      "max-snippet": -1,
    },
  },

  // =======================================================
  // BRAND ICONS
  // =======================================================

  icons: {
    icon: [
      {
        url: "/icon.png",
        type: "image/png",
      },
    ],

    apple: [
      {
        url: "/icon.png",
      },
    ],

    shortcut: "/icon.png",
  },

  // =======================================================
  // SEARCH ENGINE VERIFICATION
  // =======================================================

  verification: {
    google: "google56c3cfd324f1de1b",

    ...(process.env.BING_SITE_VERIFICATION
      ? {
          other: {
            "msvalidate.01":
              process.env.BING_SITE_VERIFICATION,
          },
        }
      : {}),
  },

  // =======================================================
  // ADDITIONAL METADATA
  // =======================================================

  other: {
    ...(validAdsenseClient
      ? {
          "google-adsense-account": adsenseClient,
        }
      : {}),
  },

  // =======================================================
  // BROWSER SETTINGS
  // =======================================================

  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },

  referrer: "strict-origin-when-cross-origin",
};

// =========================================================
// STRUCTURED DATA — ORGANIZATION
// =========================================================

const organizationSchema = {
  "@context": "https://schema.org",

  "@type": "Organization",

  "@id": `${siteUrl}/#organization`,

  name: siteName,

  alternateName: [
    "BDI",
    "Bauchi Development Initiative",
    "BDI Bauchi",
  ],

  url: siteUrl,

  description: organizationDescription,

  email: contactEmail,

  // =======================================================
  // ORGANIZATION LOGO
  // =======================================================

  logo: {
    "@type": "ImageObject",

    "@id": `${siteUrl}/#logo`,

    url: logoUrl,

    contentUrl: logoUrl,

    caption: siteName,
  },

  image: {
    "@id": `${siteUrl}/#logo`,
  },

  // =======================================================
  // PRIMARY DEVELOPMENT REGION
  // =======================================================

  areaServed: {
    "@type": "AdministrativeArea",

    name: "Bauchi State",

    containedInPlace: {
      "@type": "Country",

      name: "Nigeria",
    },
  },

  // =======================================================
  // CONTACT INFORMATION
  // =======================================================

  contactPoint: [
    {
      "@type": "ContactPoint",

      contactType: "General enquiries",

      email: contactEmail,

      url: `${siteUrl}/contact`,

      availableLanguage: ["English"],
    },
  ],

  // =======================================================
  // INSTITUTIONAL KNOWLEDGE AND DEVELOPMENT AREAS
  // =======================================================

  knowsAbout: [
    "Economic Development",
    "Social Development",
    "Regional Development",
    "Investment Facilitation",
    "Investment Research",
    "Economic Intelligence",
    "Public Policy",
    "Research and Publications",
    "Enterprise Development",
    "Entrepreneurship",
    "Small Business Development",
    "Employment Opportunities",
    "Human Capital Development",
    "Disability Inclusion",
    "Inclusive Employment",
    "Women and Girls Empowerment",
    "Humanitarian Development",
    "Community Development",
    "Local Events and Conferences",
    "Cultural Development",
    "Business and Technology",
    "Digital Transformation",
    "Agriculture",
    "Solid Minerals",
    "Tourism",
    "Energy",
    "Infrastructure Development",
    "Sustainable Development",
    "Advertising and Commercial Promotion",
    "Strategic Partnerships",
    "Public Private Partnerships",
  ],

  // =======================================================
  // OFFICIAL SOCIAL MEDIA CHANNELS
  // =======================================================

  sameAs: [
    socialLinks.x,
    socialLinks.linkedin,
    socialLinks.youtube,
    socialLinks.whatsappChannel,
  ],
};

// =========================================================
// STRUCTURED DATA — WEBSITE
// =========================================================

const websiteSchema = {
  "@context": "https://schema.org",

  "@type": "WebSite",

  "@id": `${siteUrl}/#website`,

  url: siteUrl,

  name: siteName,

  alternateName: "BDI",

  description: organizationDescription,

  inLanguage: "en-NG",

  publisher: {
    "@id": `${siteUrl}/#organization`,
  },

  about: {
    "@id": `${siteUrl}/#organization`,
  },
};

// =========================================================
// SAFE STRUCTURED DATA SERIALIZATION
// =========================================================

function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(
    /</g,
    "\\u003c"
  );
}

// =========================================================
// ROOT APPLICATION LAYOUT
// =========================================================

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-NG"
      className={`${sourceSans.variable} ${sourceSerif.variable}`}
    >

      <head>

        {/* ===============================================
            ORGANIZATION STRUCTURED DATA
        =============================================== */}

        <script
          id="bdi-organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(
              organizationSchema
            ),
          }}
        />

        {/* ===============================================
            WEBSITE STRUCTURED DATA
        =============================================== */}

        <script
          id="bdi-website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(
              websiteSchema
            ),
          }}
        />

      </head>

      <body className="font-sans bg-canvas text-ink antialiased">

        {/* ===============================================
            GOOGLE ANALYTICS
        =============================================== */}

        {analyticsEnabled && (
          <>

            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`}
              strategy="afterInteractive"
            />

            <Script
              id="google-analytics"
              strategy="afterInteractive"
            >
              {`
                window.dataLayer = window.dataLayer || [];

                function gtag() {
                  dataLayer.push(arguments);
                }

                gtag('js', new Date());

                gtag('config', '${analyticsId}');
              `}
            </Script>

          </>
        )}

        {/* ===============================================
            GOOGLE ADSENSE
            Enabled only when configured.
        =============================================== */}

        {advertisingEnabled && (

          <Script
            id="google-adsense"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            strategy="afterInteractive"
            crossOrigin="anonymous"
          />

        )}

        {/* ===============================================
            ACCESSIBILITY
        =============================================== */}

        <a
          href="#main-content"
          className="skip-link"
        >
          Skip to main content
        </a>

        {/* ===============================================
            GLOBAL SCROLL CONFIGURATION
        =============================================== */}

        <GlobalScrollConfig />

        {/* ===============================================
            GLOBAL WEBSITE STRUCTURE
        =============================================== */}

        <div className="flex min-h-screen flex-col">

          {/* GLOBAL HEADER */}

          <Header />

          {/* PAGE CONTENT */}

          <main
            id="main-content"
            className="min-w-0 flex-1"
            tabIndex={-1}
          >
            {children}
          </main>

          {/* GLOBAL FOOTER */}

          <Footer />

        </div>

        {/* ===============================================
            BDI VIRTUAL ASSISTANT
        =============================================== */}

        <AiChatBox />

        {/* ===============================================
            CONTEXTUAL NAVIGATION SUGGESTIONS
        =============================================== */}

        <Suspense fallback={null}>
          <DiscoveryPrompts />
        </Suspense>

      </body>

    </html>
  );
}