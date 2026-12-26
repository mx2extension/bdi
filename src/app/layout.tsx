
import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";

import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GlobalScrollConfig from "@/components/GlobalScrollConfig";
import AiChatBox from "@/components/AiChatBox";

// =========================================================
// BDI — GLOBAL FONT CONFIGURATION
// =========================================================

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  preload: true,
});

// =========================================================
// GLOBAL SITE CONFIGURATION
// =========================================================

const siteUrl = "https://mx2bdi.com";

const siteName = "Bauchi State Development Initiative";

const siteTitle =
  "BDI | Bauchi State Development Initiative";

const description =
  "Bauchi State Development Initiative (BDI) is an independent development platform advancing economic growth, investment, research, public policy, enterprise development, human capital and strategic partnerships across Bauchi State, Nigeria.";

const logoUrl = `${siteUrl}/icon.png`;

// Retain the existing image until a dedicated
// social sharing banner is created.
const ogImage = `${siteUrl}/icon.png`;

const analyticsId = "G-9X11EKBXN0";

// Advertising remains disabled until configured.
const adsenseClient =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "";

const advertisingEnabled =
  process.env.NEXT_PUBLIC_ADS_ENABLED === "true" &&
  /^ca-pub-\d+$/.test(adsenseClient);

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

  keywords: [
    "Bauchi State",
    "Bauchi State Development Initiative",
    "Bauchi Development Initiative",
    "BDI Bauchi",
    "Bauchi economic development",
    "Bauchi State economy",
    "Bauchi investment opportunities",
    "Investment in Bauchi State",
    "Bauchi economic intelligence",
    "Bauchi State research",
    "Bauchi public policy",
    "Bauchi government policies",
    "Bauchi development reports",
    "Bauchi business opportunities",
    "Bauchi enterprise development",
    "Bauchi employment opportunities",
    "Bauchi scholarships",
    "Bauchi grants",
    "Bauchi agriculture",
    "Bauchi tourism",
    "Bauchi innovation",
    "Bauchi digital economy",
    "Bauchi human capital development",
    "Bauchi local government areas",
    "Made in Bauchi",
    "Sustainable development Nigeria",
    "Economic development Northern Nigeria",
    "Public private partnerships Bauchi",
    "Strategic partnerships Nigeria",
    "ELI7 Foundation",
  ],

  authors: [
    {
      name: siteName,
      url: siteUrl,
    },
  ],

  creator: siteName,

  publisher: siteName,

  category: "Economic Development",

  classification:
    "Economic Development, Research, Investment, Public Policy and Enterprise",

  // =======================================================
  // OPEN GRAPH — SOCIAL SHARING
  // =======================================================

  openGraph: {
    title: siteTitle,
    description,
    url: siteUrl,
    siteName,
    locale: "en_NG",
    type: "website",

    images: [
      {
        url: ogImage,
        alt: siteName,
      },
    ],
  },

  // =======================================================
  // X / TWITTER SHARING
  // =======================================================

  twitter: {
    card: "summary",
    site: "@bdi_investNGR",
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
  // ADDITIONAL BROWSER SETTINGS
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

  description,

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

  areaServed: {
    "@type": "AdministrativeArea",
    name: "Bauchi State",

    containedInPlace: {
      "@type": "Country",
      name: "Nigeria",
    },
  },

  knowsAbout: [
    "Economic Development",
    "Investment Facilitation",
    "Economic Intelligence",
    "Public Policy",
    "Research and Publications",
    "Enterprise Development",
    "Human Capital Development",
    "Business and Technology",
    "Digital Transformation",
    "Agriculture",
    "Tourism",
    "Sustainable Development",
    "Strategic Partnerships",
    "Public Private Partnerships",
  ],

  sameAs: [
    "https://x.com/bdi_investNGR",
    "https://www.linkedin.com/company/bauchi-development-initiative-bdi/",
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

  description,

  inLanguage: "en-NG",

  publisher: {
    "@id": `${siteUrl}/#organization`,
  },
};

// =========================================================
// SAFE STRUCTURED DATA SERIALIZATION
// =========================================================

function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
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
      className={`${inter.variable} ${playfair.variable}`}
    >
      <head>
        {/* Organization structured data */}

        <script
          id="bdi-organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(organizationSchema),
          }}
        />

        {/* Website structured data */}

        <script
          id="bdi-website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(websiteSchema),
          }}
        />
      </head>

      <body className="font-sans bg-canvas text-ink antialiased">
        {/* ===============================================
            GOOGLE ANALYTICS
            Existing measurement ID preserved.
            =============================================== */}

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

        {/* ===============================================
            GOOGLE ADSENSE

            Disabled by default.

            Activate only after publisher configuration,
            privacy and consent requirements are ready.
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
          <Header />

          <main
            id="main-content"
            className="min-w-0 flex-1"
            tabIndex={-1}
          >
            {children}
          </main>

          <Footer />
        </div>

        {/* ===============================================
            BDI AI ASSISTANT
            Existing chatbot preserved.
            =============================================== */}

        <AiChatBox />
      </body>
    </html>
  );
}
