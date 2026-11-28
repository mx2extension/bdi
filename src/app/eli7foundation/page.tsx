"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Heart,
  FileText,
  ExternalLink,
  Sparkles,
  Mail,
  MapPin,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

const MENSTRUAL_HEALTH_PDF =
  "https://yevhfmwfjpebpdbmuvot.supabase.co/storage/v1/object/public/bdi-assets/ELI7_Foundation_Outreach_2.pdf";

const GOFUNDME_LINK = "https://gofund.me/47539e4f4";
const OFFICIAL_WEBSITE = "https://www.eli7foundation.org";

type SectionId = "home" | "campaign" | "contact";

const navSections: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "campaign", label: "Current Campaign" },
  { id: "contact", label: "Contact" },
];

export default function Eli7FoundationPage() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pageRootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncSectionFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "campaign" || hash === "contact" || hash === "home") {
        setActiveSection(hash);
      } else {
        setActiveSection("home");
      }
    };

    syncSectionFromHash();
    window.addEventListener("popstate", syncSectionFromHash);
    return () => window.removeEventListener("popstate", syncSectionFromHash);
  }, []);

  // Keep the BDI host platform chrome hidden on this embedded Foundation page.
  // The observer also catches chat widgets injected after the page has loaded.
  useEffect(() => {
    const selectors = [
      "body header",
      "body footer",
      "body [role='banner']",
      "body [role='contentinfo']",
      "body #tidio-chat",
      "body #intercom-container",
      "body .crisp-client",
      "body [data-testid*='chat' i]",
      "body [id*='chat' i]",
      "body [class*='chat' i]",
      "body [aria-label*='chat' i]",
      "body iframe[title*='chat' i]",
      "body iframe[title*='messenger' i]",
      "body iframe[src*='tawk.to']",
      "body iframe[src*='intercom']",
      "body iframe[src*='crisp']",
      "body iframe[src*='tidio']",
      "body iframe[src*='chatbase']",
      "body [data-chat-widget]",
    ];

    const hidden = new Map<HTMLElement, { display: string; priority: string }>();

    const hideHostElements = () => {
      document.querySelectorAll<HTMLElement>(selectors.join(", ")).forEach((element) => {
        // Never hide ELI7's own navigation or any content inside this page.
        if (pageRootRef.current?.contains(element) || hidden.has(element)) return;

        hidden.set(element, {
          display: element.style.getPropertyValue("display"),
          priority: element.style.getPropertyPriority("display"),
        });
        element.style.setProperty("display", "none", "important");
      });
    };

    hideHostElements();
    const observer = new MutationObserver(hideHostElements);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      hidden.forEach(({ display, priority }, element) => {
        if (display) element.style.setProperty("display", display, priority);
        else element.style.removeProperty("display");
      });
    };
  }, []);

  const navigate = (section: SectionId) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    window.history.pushState(null, "", `#${section}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div ref={pageRootRef} className="min-h-screen bg-[#0b2118]">
      <style>{`
        @keyframes sFadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .s-enter { animation: sFadeIn .35s ease-out; }
        body > #tidio-chat,
        body > #intercom-container,
        body > .crisp-client,
        body > [id*="chat" i],
        body > [class*="chat" i],
        body > [aria-label*="chat" i],
        body > iframe[title*="chat" i],
        body > iframe[title*="messenger" i],
        body > iframe[src*="tawk.to"],
        body > iframe[src*="intercom"],
        body > iframe[src*="crisp"],
        body > iframe[src*="tidio"],
        body > iframe[src*="chatbase"] { display: none !important; }
      `}</style>

      {/* Desktop navigation */}
      <header className="hidden lg:flex fixed top-0 inset-x-0 z-50 h-[76px] items-center justify-between gap-6 px-7 xl:px-10 bg-[#080f0c]/95 backdrop-blur-xl border-b border-white/[0.07]">
        <button
          onClick={() => navigate("home")}
          className="flex items-center gap-3 shrink-0"
          aria-label="ELI7 Foundation home"
        >
          <Image
            src="https://res.cloudinary.com/drnrbfltr/image/upload/v1793762135/a_clean_vector_style_sticker_emoji_illustration_on_bnu77d.png"
            alt="ELI7 Foundation"
            width={42}
            height={42}
            className="object-contain"
            unoptimized
          />
          <span className="text-white text-[15px] font-semibold tracking-wide">
            ELI7 <span className="text-accent">Foundation</span>
          </span>
        </button>

        <nav aria-label="Main navigation" className="flex items-center gap-1">
          {navSections.map((section) => (
            <button
              key={section.id}
              onClick={() => navigate(section.id)}
              aria-current={activeSection === section.id ? "page" : undefined}
              className={`whitespace-nowrap rounded-md px-4 py-2.5 text-xs font-medium transition-colors ${
                activeSection === section.id
                  ? "text-accent bg-white/[0.07]"
                  : "text-white/60 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              {section.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Mobile navigation */}
      <div className="lg:hidden fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[min(94vw,460px)]">
        <div className="rounded-full border border-white/10 bg-[#080f0c]/95 px-4 py-3 shadow-xl backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={() => navigate("home")}
              className="flex items-center gap-2 text-white"
              aria-label="ELI7 Foundation home"
            >
              <Image
                src="https://res.cloudinary.com/drnrbfltr/image/upload/v1793762135/a_clean_vector_style_sticker_emoji_illustration_on_bnu77d.png"
                alt=""
                width={30}
                height={30}
                unoptimized
              />
              <span className="text-xs font-semibold">ELI7 Foundation</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              className="text-accent text-xs font-semibold px-2 py-1"
            >
              {mobileMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="mt-2 rounded-2xl border border-white/10 bg-[#101a15] p-2 shadow-2xl">
            {navSections.map((section) => (
              <button
                key={section.id}
                onClick={() => navigate(section.id)}
                className={`block w-full rounded-xl px-4 py-3 text-left text-sm ${
                  activeSection === section.id
                    ? "bg-accent/10 text-accent"
                    : "text-white/75 hover:bg-white/[0.06]"
                }`}
              >
                {section.label}
              </button>
            ))}
          </nav>
        )}
      </div>

      <main className="pt-16 lg:pt-[76px]">
        {activeSection === "home" && (
          <div key="home" className="s-enter">
            <SectionHome onNav={navigate} />
            <SectionDirectorsNote />
          </div>
        )}

        {activeSection === "campaign" && (
          <div key="campaign" className="s-enter">
            <SectionCampaign />
          </div>
        )}

        {activeSection === "contact" && (
          <div key="contact" className="s-enter">
            <SectionContact />
          </div>
        )}
      </main>
    </div>
  );
}

function SectionHome({ onNav }: { onNav: (section: SectionId) => void }) {
  return (
    <>
      <section className="relative min-h-[78vh] flex items-center overflow-hidden">
        <Image
          src="https://res.cloudinary.com/drnrbfltr/image/upload/v1781768259/WhatsApp_Image_2026-05-27_at_2.24.01_PM_gxtb3g.jpg"
          alt="ELI7 Foundation community engagement"
          fill
          priority
          className="object-cover"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071a16]/95 via-[#071a16]/80 to-[#071a16]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071a16]/70 via-transparent to-transparent" />

        <div className="container mx-auto px-6 relative z-10 py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 px-4 py-2 mb-7">
              <Heart className="w-3.5 h-3.5 text-accent" />
              <span className="text-accent text-[10px] font-semibold uppercase tracking-[0.2em]">
                Extend Love. Empower Communities.
              </span>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <Image
                src="https://res.cloudinary.com/drnrbfltr/image/upload/v1793762135/a_clean_vector_style_sticker_emoji_illustration_on_bnu77d.png"
                alt="ELI7 Foundation logo"
                width={76}
                height={76}
                className="object-contain"
                unoptimized
              />
              <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl text-white leading-tight">
                <span className="text-accent">ELI7</span> Foundation
              </h1>
            </div>

            <p className="text-white/75 text-lg md:text-xl leading-relaxed max-w-2xl mb-9">
              Extending love, empowering communities, and building futures
              across Nigeria. We are a women-led organisation working to advance
              the dignity, rights, health, education and opportunities of
              underserved communities, especially women and girls and persons
              with disabilities.
            </p>

            <button
              onClick={() => onNav("campaign")}
              className="inline-flex items-center gap-3 bg-accent text-[#0b2118] px-7 py-4 text-xs font-bold uppercase tracking-widest hover:bg-[#f3d77c] transition-colors"
            >
              View Current Campaign <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Official website announcement */}
      <section className="bg-[#102d21] border-y border-accent/20 py-10 md:py-12">
        <div className="container mx-auto px-6 max-w-5xl flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <span className="block text-accent text-[10px] font-semibold uppercase tracking-[0.2em] mb-3">
              We Have Launched
            </span>
            <h2 className="font-serif text-2xl md:text-3xl text-white mb-3">
              ELI7 Foundation now has an official website.
            </h2>
            <p className="text-sm md:text-base text-white/60 leading-relaxed">
              Our official website is now live. Visit us there for the
              Foundation’s full information, programmes, activities, updates
              and ways to get involved.
            </p>
          </div>
          <a
            href={OFFICIAL_WEBSITE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-accent text-[#0b2118] px-7 py-4 text-xs font-bold uppercase tracking-widest hover:bg-[#f3d77c] transition-colors shrink-0"
          >
            Visit Official Website <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>
    </>
  );
}

function SectionDirectorsNote() {
  return (
    <section className="bg-primary-dark py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/[0.03] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/[0.03] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 max-w-3xl relative z-10">
        <div className="border-l-2 border-accent/30 pl-8 md:pl-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 relative flex-shrink-0">
              <Image
                src="https://res.cloudinary.com/drnrbfltr/image/upload/v1793762135/a_clean_vector_style_sticker_emoji_illustration_on_bnu77d.png"
                alt="Eli7 Foundation"
                fill
                className="object-contain"
                unoptimized
              />
            </div>
            <span className="block text-accent text-[10px] font-semibold uppercase tracking-[0.2em]">
              From the Director of Operations
            </span>
          </div>

          <p className="text-white/65 text-[15px] md:text-base leading-[1.85] mb-5">
            There are communities across Northern Nigeria that many people will
            never see places where basic needs like clean water, sanitary
            products, and even a single nutritious meal are not guarantees, but
            privileges. These are not headlines. They are real people, real
            families, and real children who deserve more than being forgotten.
          </p>

          <p className="text-white/65 text-[15px] md:text-base leading-[1.85] mb-5">
At ELI7, our mission is to catalyze inclusive transformation by advancing the rights and opportunities of persons with disabilities, underserved communities, especially women and girls. We break barriers through education, healthcare, economic empowerment, and protection initiatives, ensuring full participation in Nigerian society.
          </p>

          <p className="text-white/45 text-[15px] md:text-base leading-[1.85] mb-8">
            We know that with the support of as many people as possible —
            people who carry love in their hearts and a genuine desire to see
            others lifted there is no limit to what we can achieve together.
            This is just the beginning.
          </p>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 relative rounded-full overflow-hidden border border-accent/20 flex-shrink-0">
              <Image
                src="https://res.cloudinary.com/drnrbfltr/image/upload/v1787737369/d2ab0c13-fa51-4d64-b2a3-765caa32c239.png"
                alt="Amarachi Sunday"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div>
              <span className="block text-white text-sm font-medium">
                Amarachi Sunday
              </span>
              <span className="block text-white/30 text-[11px]">
                Director of Operations, Eli7 Foundation
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


function SectionCampaign() {
  return (
    <section id="outreach-campaign-2026" className="bg-[#0d241a] py-32">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <span className="block text-rose-500 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Active Campaign
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl mb-4 text-white">
            Menstrual Health Education &amp; Support Programme
          </h2>
          <p className="text-white/55 text-sm max-w-xl mx-auto mt-4">
            Our most ambitious outreach yet — reaching thousands of adolescent
            girls across schools in Bauchi State.
          </p>
          <div className="w-10 h-px bg-rose-400 mx-auto mt-6" />
        </div>

        <div className="bg-[#10291f] border border-pink-500/15 p-8 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-pink-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-28 h-28 bg-pink-500/5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
              <div>
                <span className="inline-flex items-center gap-2 bg-pink-500/10 border border-pink-500/20 text-pink-400 text-[10px] font-semibold uppercase tracking-[0.2em] px-3 py-1.5 mb-4">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500" />
                  </span>
                  2026 / 2027 Programme
                </span>
                <h3 className="font-serif text-2xl text-white mb-2">
                  Comprehensive School Outreach &amp; Amara Digital Platform
                </h3>
                <p className="text-sm text-white/40">
                  20–30 Schools Target &middot; Bauchi State
                </p>
              </div>
              <div className="flex gap-3 flex-shrink-0">
                <a
                  href={MENSTRUAL_HEALTH_PDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white/[0.06] border border-white/[0.08] text-white/80 px-5 py-3 text-[11px] font-semibold uppercase tracking-widest hover:bg-white/[0.1] hover:border-pink-500/25 transition-all"
                >
                  <FileText className="w-4 h-4" />
                  Proposal
                </a>
                <a
                  href={GOFUNDME_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-pink-500 text-white px-6 py-3 text-[11px] font-semibold uppercase tracking-widest hover:bg-pink-600 transition-all"
                >
                  <Heart className="w-4 h-4" />
                  GoFundMe
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { value: "4,000–6,000", label: "Girls to be Reached" },
                { value: "144K+", label: "Sanitary Pads" },
                { value: "20–30", label: "Schools" },
                { value: "Amara", label: "Digital Health App" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-pink-500/[0.05] border border-pink-500/10 p-5 text-center"
                >
                  <span className="block font-serif text-2xl md:text-3xl text-pink-400 mb-1">
                    {stat.value}
                  </span>
                  <span className="text-[10px] text-pink-300/30 uppercase tracking-[0.15em]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-sm text-pink-100/40 leading-relaxed mb-8">
              Beyond workshops and sanitary product distribution, this programme
              includes parent and teacher sensitisation, physical wellness
              journals, and the development of{" "}
              <span className="text-pink-400 font-medium">Amara</span> — a
              multilingual digital health companion app with Hausa language
              support and offline capability for sustained, long-term impact.
            </p>

            <div className="bg-white/[0.03] border border-pink-500/10 p-6">
              <div className="flex items-center gap-3 mb-5">
                <Sparkles className="w-5 h-5 text-pink-400" />
                <h4 className="font-serif text-lg text-white">Funding Tiers</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-white/[0.03] border border-pink-500/10 p-5">
                  <span className="block text-[10px] text-pink-400/70 font-semibold uppercase tracking-[0.2em] mb-2">
                    Tier 1 — Field Operations
                  </span>
                  <span className="block font-serif text-2xl text-white mb-2">
                    $32,000 – $48,000
                  </span>
                  <p className="text-[12px] text-white/30 leading-relaxed">
                    Fully funds direct physical outreach — sanitary pads, hygiene
                    kits, workshops, and community advocacy across 20–30
                    schools.
                  </p>
                </div>
                <div className="bg-pink-500/[0.06] border border-pink-500/20 p-5">
                  <span className="block text-[10px] text-pink-400 font-semibold uppercase tracking-[0.2em] mb-2">
                    Tier 2 — Complete Programme
                  </span>
                  <span className="block font-serif text-2xl text-pink-400 mb-2">
                    $47,000 – $75,000
                  </span>
                  <p className="text-[12px] text-white/40 leading-relaxed">
                    Includes all field operations plus full development and
                    deployment of the Amara digital health platform for long-term
                    impact.
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-pink-500/10">
                <a
                  href={GOFUNDME_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-pink-500 text-white px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-pink-600 transition-all"
                >
                  <Heart className="w-4 h-4" />
                  Contribute to This Outreach
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
                <p className="text-[10px] text-white/20 mt-3 leading-relaxed">
                  This GoFundMe campaign is temporary and will be taken down
                  once the project is fully funded and completed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



function SectionContact() {
  return (
    <section className="min-h-[75vh] bg-[#071a16] py-28 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="block text-accent text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Get in Touch
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white mb-4">
            Contact ELI7 Foundation
          </h2>
          <p className="text-white/55 text-sm leading-relaxed">
            For enquiries, partnerships or more information about our work,
            please reach out to us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto text-center">
          <div>
            <Mail className="w-6 h-6 text-accent mx-auto mb-4" />
            <h3 className="text-xs text-white/40 uppercase tracking-widest mb-2">
              Email
            </h3>
            <a
              href="mailto:eli7foundation@gmail.com"
              className="text-white/80 text-sm hover:text-accent transition-colors"
            >
              eli7foundation@gmail.com
            </a>
          </div>

          <div>
            <MapPin className="w-6 h-6 text-accent mx-auto mb-4" />
            <h3 className="text-xs text-white/40 uppercase tracking-widest mb-2">
              Location
            </h3>
            <span className="text-white/80 text-sm">Bauchi State, Nigeria</span>
          </div>

          <div>
            <FaWhatsapp className="w-6 h-6 text-accent mx-auto mb-4" />
            <h3 className="text-xs text-white/40 uppercase tracking-widest mb-2">
              Call or WhatsApp
            </h3>
            <a
              href="https://wa.me/2347034684943"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 text-sm hover:text-accent transition-colors"
            >
              +234 703 468 4943
            </a>
          </div>
        </div>

        <div className="border-t border-white/[0.06] mt-20 pt-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="font-serif text-2xl text-accent">ELI7</span>
            <span className="text-white/40 text-sm">Foundation</span>
          </div>
          <p className="text-sm text-white/45 mb-5">
            For the full story, programmes and latest updates, visit our
            official website.
          </p>
          <a
            href={OFFICIAL_WEBSITE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent text-sm underline underline-offset-4 hover:text-white transition-colors"
          >
            www.eli7foundation.org <ExternalLink className="w-4 h-4" />
          </a>
          <div className="mt-8">
            <a
              href="/"
              className="text-[10px] text-white/30 uppercase tracking-widest hover:text-accent transition-colors"
            >
              &larr; Back to BDI
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
