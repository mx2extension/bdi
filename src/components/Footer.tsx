"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import {
  ComposableMap,
  Geographies,
  Geography,
} from "react-simple-maps";

import type { Feature } from "geojson";

import NewsletterForm from "@/components/NewsletterForm";

// ======================================================
// CONFIGURATION
// ======================================================

const logoUrl =
  "https://res.cloudinary.com/drnrbfltr/image/upload/v1781946164/file_00000000917071f492d4f57a5487aa02_btpy4b.png";

const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const socialUrls = {
  x: "https://x.com/bdi_investNGR",

  linkedin:
    "https://www.linkedin.com/company/bauchi-development-initiative-bdi/",

  youtube:
    "https://youtube.com/@BDI.investNGR",
};

// ======================================================
// GEOGRAPHY TYPES
// ======================================================

type MapGeography = Feature & {
  rsmKey: string;
};

interface GeographyRenderProps {
  geographies: MapGeography[];
}

// ======================================================
// FOOTER NAVIGATION TYPES
// ======================================================

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterGroup {
  title: string;
  links: FooterLink[];
}

// ======================================================
// FOOTER NAVIGATION
// ======================================================

const footerGroups: FooterGroup[] = [
  {
    title: "Our Institution",
    links: [
      {
        label: "About BDI",
        href: "/about/bdi",
      },
      {
        label: "About Bauchi State",
        href: "/about/bsg",
      },
      {
        label: "Our History",
        href: "/firm/history",
      },
      {
        label: "Leadership Team",
        href: "/firm/team",
      },
      {
        label: "Careers & Opportunities",
        href: "/careers",
      },
      {
        label: "Post a Job",
        href: "/careers/post-job",
      },
      {
        label: "Manage Vacancy",
        href: "/careers/manage-job",
      },
      {
        label: "Contact",
        href: "/contact",
      },
    ],
  },

  {
    title: "Investment",
    links: [
      {
        label: "Investment Overview",
        href: "/investments",
      },
      {
        label: "Agriculture",
        href: "/investments/agriculture",
      },
      {
        label: "Solid Minerals",
        href: "/investments/solid-minerals",
      },
      {
        label: "Tourism",
        href: "/investments/tourism",
      },
      {
        label: "Energy",
        href: "/investments/energy",
      },
      {
        label: "Infrastructure",
        href: "/investments/infrastructure",
      },
      {
        label: "Investment Map",
        href: "/investment-map",
      },
    ],
  },

  {
    title: "Development",
    links: [
      {
        label: "Projects & Initiatives",
        href: "/projects",
      },
      {
        label: "Innovation",
        href: "/innovation",
      },
      {
        label: "Our Impact",
        href: "/impact",
      },
      {
        label: "Economic Opportunities",
        href: "/investments",
      },
    ],
  },

  {
    title: "Media & Resources",
    links: [
      {
        label: "News & Insights",
        href: "/media/news",
      },
      {
        label: "Media Gallery",
        href: "/media/gallery",
      },
      {
        label: "Events in Bauchi",
        href: "/events",
      },
      {
        label: "Submit an Event",
        href: "/events/submit",
      },
      {
        label: "Frequently Asked Questions",
        href: "/faqs",
      },
      {
        label: "Advertising & Sponsorship",
        href: "/advertise",
      },
    ],
  },

  {
    title: "Collaborations",
    links: [
      {
        label: "Strategic Partnerships",
        href: "/contact",
      },
      {
        label: "ELI7 Foundation",
        href: "https://www.eli7foundation.org",
        external: true,
      },
      {
        label: "FindOneCampus",
        href: "https://www.findoncampus.com",
        external: true,
      },
    ],
  },
];

// ======================================================
// SOCIAL MEDIA ICONS
// ======================================================

function XIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.937v5.669H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.063 2.063 0 1 1 0-4.126 2.063 2.063 0 0 1 0 4.126zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.376.505a3.016 3.016 0 0 0-2.122 2.136C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.376-.505a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

// ======================================================
// SOCIAL LINKS
// ======================================================

function SocialLinks() {
  const className =
    "flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-[#092E22]";

  return (
    <div className="flex items-center gap-3">
      <a
        href={socialUrls.x}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="BDI on X"
        title="BDI on X"
        className={className}
      >
        <XIcon />
      </a>

      <a
        href={socialUrls.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="BDI on LinkedIn"
        title="BDI on LinkedIn"
        className={className}
      >
        <LinkedInIcon />
      </a>

      <a
        href={socialUrls.youtube}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="BDI on YouTube"
        title="BDI on YouTube"
        className={className}
      >
        <YouTubeIcon />
      </a>
    </div>
  );
}

// ======================================================
// FULL FOOTER BACKGROUND GLOBE
// ======================================================

function FooterGlobe() {
  const globeRef =
    useRef<HTMLDivElement>(null);

  const [rotation, setRotation] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] =
    useState(false);

  const [globeSize, setGlobeSize] =
    useState(1800);

  // AUTOMATIC BACKGROUND SIZING

  useEffect(() => {
    const element = globeRef.current;

    if (!element) return;

    function updateSize() {
      if (!element) return;

      const width = element.clientWidth;
      const height = element.clientHeight;

      if (!width || !height) return;

      const diagonal = Math.hypot(
        width,
        height
      );

      const size = Math.ceil(
        diagonal * 1.15
      );

      setGlobeSize(size);
    }

    updateSize();

    if (typeof ResizeObserver !== "undefined") {
      const observer =
        new ResizeObserver(updateSize);

      observer.observe(element);

      return () => observer.disconnect();
    }

    window.addEventListener(
      "resize",
      updateSize
    );

    return () => {
      window.removeEventListener(
        "resize",
        updateSize
      );
    };
  }, []);

  // REDUCED MOTION PREFERENCE

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function updatePreference() {
      setReducedMotion(media.matches);
    }

    updatePreference();

    media.addEventListener(
      "change",
      updatePreference
    );

    return () => {
      media.removeEventListener(
        "change",
        updatePreference
      );
    };
  }, []);

  // ANIMATE ONLY WHEN THE FOOTER IS VISIBLE

  useEffect(() => {
    const element = globeRef.current;

    if (!element) return;

    if (
      typeof IntersectionObserver ===
      "undefined"
    ) {
      setVisible(true);
      return;
    }

    const observer =
      new IntersectionObserver(
        (entries) => {
          setVisible(
            entries.some(
              (entry) => entry.isIntersecting
            )
          );
        },
        {
          threshold: 0,
        }
      );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // GLOBE ROTATION

  useEffect(() => {
    if (!visible || reducedMotion) return;

    const timer = window.setInterval(() => {
      setRotation(
        (previous) =>
          (previous + 0.18) % 360
      );
    }, 100);

    return () => window.clearInterval(timer);
  }, [visible, reducedMotion]);

  return (
    <div
      ref={globeRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden"
    >
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: globeSize,
          height: globeSize,
          opacity: 0.065,
        }}
      >
        <ComposableMap
          projection="geoOrthographic"
          projectionConfig={{
            rotate: [rotation, -12, 0],
            scale: 298,
          }}
          width={600}
          height={600}
          style={{
            width: "100%",
            height: "100%",
            display: "block",
          }}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }: GeographyRenderProps) =>
              geographies.map(
                (geo: MapGeography) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#FFFFFF"
                    stroke="#092E22"
                    strokeWidth={0.25}
                    style={{
                      default: {
                        outline: "none",
                      },
                      hover: {
                        outline: "none",
                      },
                      pressed: {
                        outline: "none",
                      },
                    }}
                  />
                )
              )
            }
          </Geographies>
        </ComposableMap>
      </div>
    </div>
  );
}

// ======================================================
// FOOTER NAVIGATION LINK
// ======================================================

function FooterNavigationLink({
  item,
}: {
  item: FooterLink;
}) {
  const className =
    "inline-flex items-center gap-2 text-sm leading-relaxed text-white/70 transition-colors hover:text-white hover:underline underline-offset-4";

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {item.label}

        <ArrowUpRight
          className="h-3 w-3 shrink-0"
          strokeWidth={1.7}
          aria-hidden="true"
        />
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      className={className}
    >
      {item.label}
    </Link>
  );
}

// ======================================================
// FOOTER ACTION LINKS
// ======================================================

function FooterActionLinks() {
  const actionClass =
    "text-sm font-medium text-white transition-colors hover:text-[#F3E5AB] hover:underline underline-offset-4 focus-visible:underline";

  return (
    <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">

      <Link
        href="/contact"
        className={actionClass}
      >
        Partner with us
      </Link>

      <Link
        href="/advertise"
        className={actionClass}
      >
        Advertise with us
      </Link>

      <Link
        href="/careers/post-job"
        className="text-sm font-medium text-[#F3E5AB] transition-colors hover:text-white hover:underline underline-offset-4 focus-visible:underline"
      >
        Post a Job
      </Link>

      <Link
        href="/events/submit"
        className={actionClass}
      >
        Submit an Event
      </Link>

    </div>
  );
}

// ======================================================
// MAIN FOOTER
// ======================================================

export default function Footer() {
  const currentYear =
    new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-[#092E22] text-white">

      {/* FULL FOOTER BACKGROUND */}

      <FooterGlobe />

      <div className="relative z-10">

        {/* ==========================================
            NEWSLETTER
        ========================================== */}

        <section
          id="bdi-newsletter"
          className="border-b border-white/15"
        >
          <div className="site-container py-12 lg:py-16">

            <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">

              <div>
                <p className="mb-3 text-xs font-medium uppercase tracking-wider text-white/65">
                  The Bauchi Development Brief
                </p>

                <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  Stay informed. Stay connected.
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70">
                  Receive updates on economic development,
                  investment opportunities, upcoming events,
                  institutional publications and strategic
                  initiatives across Bauchi State.
                </p>
              </div>

              <div>
                <NewsletterForm />

                <p className="mt-3 text-xs leading-relaxed text-white/60">
                  Your information is handled in accordance
                  with our{" "}

                  <Link
                    href="/privacy-policy"
                    className="text-white underline underline-offset-2"
                  >
                    Privacy Policy
                  </Link>

                  .
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* ==========================================
            INSTITUTIONAL INFORMATION
        ========================================== */}

        <section className="border-b border-white/15">

          <div className="site-container py-12 lg:py-16">

            <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-20">

              <div>

                <Link
                  href="/"
                  aria-label="BDI homepage"
                  className="inline-flex items-center"
                >
                  <Image
                    src={logoUrl}
                    alt="Bauchi State Development Initiative"
                    width={180}
                    height={70}
                    unoptimized
                    className="h-16 w-auto object-contain"
                  />
                </Link>

                <h2 className="mt-6 font-serif text-2xl font-semibold text-white sm:text-3xl">
                  Building a prosperous Bauchi.
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-[1.9] text-white/70">
                  Bauchi State Development Initiative (BDI)
                  is a long-term development initiative
                  focused on advancing economic
                  transformation, investment, enterprise
                  development, research, innovation and
                  strategic partnerships across Bauchi
                  State, Nigeria.
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm text-white/70">

                  <MapPin
                    className="h-4 w-4 shrink-0"
                    strokeWidth={1.7}
                  />

                  Bauchi, Bauchi State, Nigeria

                </div>

              </div>

              {/* CONNECT WITH BDI */}

              <div className="flex flex-col justify-center">

                <h3 className="text-lg font-semibold text-white">
                  Connect with BDI
                </h3>

                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
                  Follow our institutional activities,
                  development perspectives and investment
                  updates.
                </p>

                <div className="mt-6">
                  <SocialLinks />
                </div>

                {/* CLEAN ACTION LINKS WITHOUT ARROWS */}

                <FooterActionLinks />

              </div>

            </div>

          </div>

        </section>

        {/* ==========================================
            FOOTER NAVIGATION
        ========================================== */}

        <section className="border-b border-white/15">

          <div className="site-container py-12 lg:py-16">

            <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-8">

              {footerGroups.map((group) => (

                <div key={group.title}>

                  <h3 className="mb-5 text-sm font-semibold text-white">
                    {group.title}
                  </h3>

                  <ul className="space-y-3">

                    {group.links.map((item) => (

                      <li
                        key={`${item.label}-${item.href}`}
                      >

                        <FooterNavigationLink
                          item={item}
                        />

                      </li>

                    ))}

                  </ul>

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* ==========================================
            LEGAL AND COPYRIGHT
        ========================================== */}

        <div className="site-container py-7 lg:py-8">

          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">

            <p className="text-xs leading-relaxed text-white/65">
              © {currentYear} Bauchi State Development
              Initiative. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">

              <Link
                href="/privacy-policy"
                className="text-xs text-white/70 transition-colors hover:text-white hover:underline underline-offset-4"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms-of-use"
                className="text-xs text-white/70 transition-colors hover:text-white hover:underline underline-offset-4"
              >
                Terms of Use
              </Link>

              <Link
                href="/faqs"
                className="text-xs text-white/70 transition-colors hover:text-white hover:underline underline-offset-4"
              >
                FAQs
              </Link>

            </div>

          </div>

          <div className="mt-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

            <p className="max-w-3xl text-[11px] leading-relaxed text-white/50">
              Information published on this platform is
              intended for development, educational and
              informational purposes. BDI is not an official
              government website.
            </p>

            <p className="shrink-0 text-[11px] text-white/50">
              Designed by{" "}

              <a
                href="https://crbvx.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#E85B45]"
              >
                CRBVX
              </a>

            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}