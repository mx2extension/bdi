"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";

import {
  ArrowRight,
  ArrowUpRight,
  Monitor,
  Newspaper,
  Mail,
  Building2,
  Globe2,
  BarChart3,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronRight,
  Handshake,
} from "lucide-react";

// ======================================================
// SUPABASE
// ======================================================

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL!;

const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(
  supabaseUrl,
  supabaseKey
);

// ======================================================
// ADVERTISING OPPORTUNITIES
// ======================================================

const advertisingOptions = [
  {
    icon: Monitor,
    title: "Display Advertising",
    description:
      "Promote your business, products and services through strategically positioned digital advertisements across the BDI platform.",
    features: [
      "Homepage advertising",
      "News and editorial placements",
      "Business directory advertising",
      "Events calendar advertising",
      "Responsive digital banners",
    ],
  },
  {
    icon: Newspaper,
    title: "Sponsored Publications",
    description:
      "Communicate your organisation's expertise, initiatives and commercial offerings through clearly identified sponsored editorial content.",
    features: [
      "Sponsored articles",
      "Business features",
      "Industry insights",
      "Corporate announcements",
    ],
  },
  {
    icon: Mail,
    title: "Newsletter Sponsorship",
    description:
      "Connect with subscribers interested in economic development, investment, enterprise and emerging opportunities.",
    features: [
      "Newsletter sponsorship",
      "Sponsored announcements",
      "Featured opportunities",
      "Brand recognition",
    ],
  },
  {
    icon: Handshake,
    title: "Institutional Sponsorship",
    description:
      "Explore strategic sponsorship arrangements that support economic knowledge, research, enterprise development and public engagement.",
    features: [
      "Research sponsorship",
      "Development initiatives",
      "Special publications",
      "Featured and sponsored events",
      "Custom institutional campaigns",
    ],
  },
];

// ======================================================
// ADVERTISING PLACEMENTS
// ======================================================

const placements = [
  {
    name: "Homepage Leaderboard",
    location: "Homepage",
    dimensions: "970 × 90 px",
    width: 970,
    height: 90,
    description:
      "Horizontal brand visibility between major homepage sections.",
  },
  {
    name: "Homepage In-content",
    location: "Homepage",
    dimensions: "970 × 250 px",
    width: 970,
    height: 250,
    description:
      "Larger advertising space within homepage content.",
  },
  {
    name: "News Leaderboard",
    location: "News directory",
    dimensions: "970 × 90 px",
    width: 970,
    height: 90,
    description:
      "Horizontal advertising alongside news and updates.",
  },
  {
    name: "Editorial Rectangle",
    location: "News, research and business",
    dimensions: "336 × 280 px",
    width: 336,
    height: 280,
    description:
      "Compact advertising space alongside relevant content.",
  },
  {
    name: "Vertical Sidebar",
    location: "Individual articles",
    dimensions: "300 × 600 px",
    width: 300,
    height: 600,
    description:
      "Extended vertical visibility on desktop editorial pages.",
  },
  {
    name: "In-article Advertising",
    location: "Articles and publications",
    dimensions: "728 × 180 px",
    width: 728,
    height: 180,
    description:
      "Advertising integrated between sections of long-form content.",
  },
  {
    name: "Events Leaderboard",
    location: "Events calendar and listings",
    dimensions: "970 × 90 px",
    width: 970,
    height: 90,
    description:
      "Horizontal brand visibility on the events calendar, event date pages and individual event listings.",
  },
  {
    name: "Events Sidebar",
    location: "Events directory and details",
    dimensions: "336 × 280 px",
    width: 336,
    height: 280,
    description:
      "Compact desktop advertising alongside upcoming events and event information.",
  },
];

// ======================================================
// FORM OPTIONS
// ======================================================

const advertisingTypes = [
  {
    value: "banner_advertising",
    label: "Display / Banner Advertising",
  },
  {
    value: "sponsored_content",
    label: "Sponsored Publications",
  },
  {
    value: "newsletter_sponsorship",
    label: "Newsletter Sponsorship",
  },
  {
    value: "institutional_sponsorship",
    label: "Institutional Sponsorship",
  },
  {
    value: "custom_campaign",
    label: "Custom Campaign / Event Promotion",
  },
  {
    value: "other",
    label: "Other Commercial Enquiry",
  },
];

const placementOptions = [
  "Homepage Leaderboard",
  "Homepage In-content",
  "News Leaderboard",
  "News Sidebar",
  "In-article Advertisement",
  "Article Sidebar",
  "Research Sidebar",
  "Opportunities Leaderboard",
  "Business Directory Sidebar",
  "Events Leaderboard",
  "Events Sidebar",
  "Pre-footer Banner",
  "Multiple Placements",
  "Not Yet Decided",
];

const budgetOptions = [
  "Below ₦100,000",
  "₦100,000 – ₦250,000",
  "₦250,000 – ₦500,000",
  "₦500,000 – ₦1,000,000",
  "₦1,000,000 – ₦5,000,000",
  "Above ₦5,000,000",
  "Open to Discussion",
];

const durationOptions = [
  "One Week",
  "Two Weeks",
  "One Month",
  "Three Months",
  "Six Months",
  "One Year",
  "Custom Duration",
  "Not Yet Decided",
];

// ======================================================
// FORM STATE
// ======================================================

const initialForm = {
  full_name: "",
  company_name: "",
  email: "",
  phone: "",
  website: "",
  advertising_type: "",
  preferred_placement: "",
  estimated_budget: "",
  campaign_duration: "",
  message: "",
};

// ======================================================
// ADVERTISE PAGE
// ======================================================

export default function AdvertisePage() {
  const [form, setForm] =
    useState(initialForm);

  const [consent, setConsent] =
    useState(false);

  const [honeypot, setHoneypot] =
    useState("");

  const [submitting, setSubmitting] =
    useState(false);

  const [submitted, setSubmitted] =
    useState(false);

  const [error, setError] =
    useState("");

  function updateField(
    field: keyof typeof initialForm,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  // ====================================================
  // DIRECT SUPABASE SUBMISSION
  // ====================================================

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (submitting) return;

    setError("");

    if (honeypot) return;

    if (!consent) {
      setError(
        "Please acknowledge the privacy policy before submitting."
      );
      return;
    }

    if (
      form.full_name.trim().length < 2 ||
      form.company_name.trim().length < 2 ||
      !form.email.trim() ||
      !form.advertising_type ||
      form.message.trim().length < 5
    ) {
      setError(
        "Please complete all required fields."
      );
      return;
    }

    setSubmitting(true);

    try {
      const { error: submissionError } =
        await supabase
          .from("advertising_enquiries")
          .insert({
            full_name:
              form.full_name.trim(),

            company_name:
              form.company_name.trim(),

            email:
              form.email.trim().toLowerCase(),

            phone:
              form.phone.trim() || null,

            website:
              form.website.trim() || null,

            advertising_type:
              form.advertising_type,

            preferred_placement:
              form.preferred_placement || null,

            estimated_budget:
              form.estimated_budget || null,

            campaign_duration:
              form.campaign_duration || null,

            message:
              form.message.trim(),
          });

      if (submissionError) {
        throw submissionError;
      }

      setSubmitted(true);
      setForm(initialForm);
      setConsent(false);
    } catch (submissionError) {
      console.error(
        "Advertising enquiry submission failed:",
        submissionError
      );

      setError(
        "We could not submit your enquiry. Please try again or contact BDI directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-canvas text-ink">
      {/* BREADCRUMBS */}

      <div className="border-b border-line bg-white">
        <div className="site-container flex flex-wrap items-center gap-2 py-4 text-xs text-ink-muted">
          <Link
            href="/"
            className="hover:text-primary"
          >
            Home
          </Link>

          <ChevronRight size={12} />

          <span className="font-medium text-primary">
            Advertise with BDI
          </span>
        </div>
      </div>

      {/* HERO */}

      <section
        className="relative overflow-hidden text-white"
        style={{
          backgroundColor: "#092E22",
        }}
      >
        <div className="site-container relative py-16 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div className="max-w-3xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Advertising & Commercial Partnerships
              </p>

              <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
                Connect your brand with economic opportunity.
              </h1>

              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/75 md:text-base">
                Advertise with Bauchi State Development
                Initiative and position your organisation
                within a growing platform dedicated to
                economic development, investment, enterprise,
                innovation and strategic opportunities.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#advertising-enquiry"
                  className="inline-flex items-center justify-center gap-3 bg-accent px-6 py-4 text-sm font-semibold text-primary-dark transition hover:bg-accent-light"
                >
                  Request advertising information

                  <ArrowRight size={17} />
                </a>

                <a
                  href="#advertising-options"
                  className="inline-flex items-center justify-center gap-3 border border-white/30 px-6 py-4 text-sm font-medium text-white transition hover:border-accent"
                >
                  Explore opportunities
                </a>
              </div>
            </div>

            <div className="border border-white/15 bg-white/5 p-7 md:p-9">
              <Globe2
                size={36}
                strokeWidth={1.3}
                className="mb-6 text-accent"
              />

              <h2 className="font-serif text-2xl font-semibold">
                Local relevance.
                <br />
                Broader visibility.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-white/65">
                A commercial platform designed to connect
                businesses, institutions and development
                stakeholders with relevant audiences.
              </p>

              <div className="mt-7 space-y-4">
                {[
                  "Businesses and entrepreneurs",
                  "Investors and institutions",
                  "Development stakeholders",
                  "Professionals and opportunity seekers",
                  "Event organisers and attendees",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm text-white/85"
                  >
                    <CheckCircle2
                      size={16}
                      className="shrink-0 text-accent"
                    />

                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMMERCIAL VALUE */}

      <section className="border-b border-line bg-white">
        <div className="site-container grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            {
              icon: Globe2,
              title: "Relevant Visibility",
              description:
                "Reach audiences interested in business, investment and development.",
            },
            {
              icon: BarChart3,
              title: "Strategic Placement",
              description:
                "Choose advertising formats aligned with your campaign objectives.",
            },
            {
              icon: ShieldCheck,
              title: "Editorial Integrity",
              description:
                "Commercial content is clearly identified and distinguished from independent reporting.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-start gap-4 px-5 py-7 md:px-8"
              >
                <Icon
                  size={26}
                  strokeWidth={1.5}
                  className="shrink-0 text-primary"
                />

                <div>
                  <h3 className="text-sm font-semibold text-ink">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ADVERTISING OPTIONS */}

      <section
        id="advertising-options"
        className="section-space scroll-mt-48"
      >
        <div className="site-container">
          <div className="mb-10 max-w-3xl">
            <p className="eyebrow">
              Commercial Opportunities
            </p>

            <h2 className="section-heading mt-3">
              Advertising solutions for different objectives.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              Whether you are promoting a local enterprise,
              introducing a new service or developing
              institutional visibility, BDI offers flexible
              commercial partnership opportunities.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {advertisingOptions.map((option) => {
              const Icon = option.icon;

              return (
                <article
                  key={option.title}
                  className="border border-line bg-white p-7 md:p-9"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center bg-primary-soft text-primary">
                    <Icon
                      size={25}
                      strokeWidth={1.5}
                    />
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-ink">
                    {option.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                    {option.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {option.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-ink-secondary"
                      >
                        <CheckCircle2
                          size={15}
                          className="shrink-0 text-primary"
                        />

                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#advertising-enquiry"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    Discuss this opportunity

                    <ArrowUpRight size={15} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ADVERTISING PLACEMENTS */}

      <section className="section-space border-y border-line bg-white">
        <div className="site-container">
          <div className="mb-10 max-w-3xl">
            <p className="eyebrow">
              Digital Advertising Inventory
            </p>

            <h2 className="section-heading mt-3">
              Advertising placements
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              Explore our planned advertising formats.
              Placement availability is confirmed during
              campaign discussions.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {placements.map((placement) => (
              <article
                key={placement.name}
                className="overflow-hidden border border-line"
              >
                <div className="flex h-48 items-center justify-center bg-surface-muted p-6">
                  <div
                    className="flex items-center justify-center border border-dashed border-primary/40 bg-primary-soft"
                    style={{
                      aspectRatio:
                        `${placement.width} / ${placement.height}`,

                      width:
                        placement.height > placement.width
                          ? "70px"
                          : "100%",

                      maxWidth: "230px",
                      maxHeight: "145px",
                    }}
                  >
                    <div className="px-2 text-center">
                      <span className="block text-[9px] font-medium uppercase tracking-wider text-primary">
                        Advertisement
                      </span>

                      <span className="mt-1 block text-xs font-semibold text-primary">
                        {placement.dimensions}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                    {placement.location}
                  </span>

                  <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                    {placement.name}
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                    {placement.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs leading-relaxed text-ink-muted">
            Dimensions are recommended creative
            specifications. Actual display sizes may
            vary depending on the device, placement
            and responsive layout.
          </p>

          {/* EVENT PROMOTION */}

          <div className="mt-8 flex flex-col justify-between gap-5 border border-line bg-primary-soft p-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <h3 className="font-serif text-xl font-semibold text-primary-dark">
                Featured and Sponsored Events
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Give your conference, exhibition, training
                programme or community event greater
                visibility on the BDI events calendar.
                Select Custom Campaign / Event Promotion
                when submitting your advertising enquiry.
              </p>

              <p className="mt-2 text-xs text-ink-muted">
                Include the event title and submission
                reference, if available, in your message.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3">
              <a
                href="#advertising-enquiry"
                onClick={() =>
                  updateField(
                    "advertising_type",
                    "custom_campaign"
                  )
                }
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Promote an Event

                <ArrowUpRight size={15} />
              </a>

              <Link
                href="/events"
                className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
              >
                View Events Calendar

                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CAMPAIGN PROCESS */}

      <section className="section-space">
        <div className="site-container">
          <div className="mb-10">
            <p className="eyebrow">
              Working With BDI
            </p>

            <h2 className="section-heading mt-3">
              How advertising works
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: "01",
                title: "Submit an enquiry",
                description:
                  "Tell us about your organisation, objectives and preferred advertising opportunity.",
              },
              {
                number: "02",
                title: "Campaign consultation",
                description:
                  "We discuss your requirements, placement availability and commercial terms.",
              },
              {
                number: "03",
                title: "Creative approval",
                description:
                  "Submit your advertising materials for technical and editorial review.",
              },
              {
                number: "04",
                title: "Campaign activation",
                description:
                  "Approved advertisements are published according to the agreed campaign schedule.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="border border-line bg-white p-6"
              >
                <span className="font-serif text-4xl text-primary/35">
                  {step.number}
                </span>

                <h3 className="mt-5 text-base font-semibold text-ink">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL INTEGRITY */}

      <section
        className="text-white"
        style={{
          backgroundColor: "#0F4C3A",
        }}
      >
        <div className="site-container py-12 md:py-16">
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <ShieldCheck
                size={35}
                strokeWidth={1.4}
                className="mb-5 text-accent"
              />

              <h2 className="font-serif text-3xl font-semibold">
                Commercial partnerships. Independent
                editorial standards.
              </h2>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-white/80">
              <p>
                BDI is committed to maintaining a clear
                distinction between advertising, sponsored
                publications and independent editorial
                content.
              </p>

              <p>
                Advertising arrangements do not constitute
                institutional endorsement, government
                approval or preferential editorial
                coverage.
              </p>

              <p>
                All advertising materials are subject
                to review, applicable legal requirements
                and BDI&apos;s commercial and editorial
                standards. We reserve the right to decline
                unsuitable advertising materials.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ADVERTISING ENQUIRY */}

      <section
        id="advertising-enquiry"
        className="section-space scroll-mt-48"
      >
        <div className="site-container">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.7fr]">
            {/* FORM INTRODUCTION */}

            <div>
              <p className="eyebrow">
                Commercial Enquiries
              </p>

              <h2 className="section-heading mt-3">
                Let us discuss your advertising objectives.
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-ink-secondary">
                Complete the enquiry form with information
                about your organisation and proposed
                campaign.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                Advertising rates are determined according
                to placement, campaign duration, format
                and commercial requirements.
              </p>

              <div className="mt-8 border border-line bg-white p-6">
                <Building2
                  size={25}
                  strokeWidth={1.5}
                  className="mb-4 text-primary"
                />

                <h3 className="font-semibold text-ink">
                  Institutional enquiries
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  For broader development partnerships
                  and institutional collaborations,
                  contact BDI directly.
                </p>

                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                  Contact BDI

                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            {/* FORM CONTAINER */}

            <div className="border border-line bg-white p-6 md:p-9">
              {submitted ? (
                <div
                  role="status"
                  className="py-12 text-center"
                >
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center bg-primary-soft text-primary">
                    <CheckCircle2
                      size={34}
                      strokeWidth={1.5}
                    />
                  </div>

                  <h3 className="font-serif text-3xl font-semibold text-ink">
                    Enquiry received
                  </h3>

                  <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-secondary">
                    Thank you for your interest in
                    advertising with BDI. Your enquiry
                    has been submitted successfully
                    for review.
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      setSubmitted(false)
                    }
                    className="mt-7 bg-primary px-6 py-3 text-sm font-semibold text-white"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-ink">
                      Advertising enquiry form
                    </h3>

                    <p className="mt-2 text-xs text-ink-muted">
                      Fields marked with * are required.
                    </p>
                  </div>

                  {/* HONEYPOT */}

                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "-9999px",
                    }}
                  >
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      name="company_fax"
                      value={honeypot}
                      onChange={(event) =>
                        setHoneypot(event.target.value)
                      }
                    />
                  </div>

                  {/* CONTACT DETAILS */}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="full_name"
                        className="form-label"
                      >
                        Full name *
                      </label>

                      <input
                        id="full_name"
                        type="text"
                        autoComplete="name"
                        required
                        maxLength={150}
                        className="form-control"
                        placeholder="Your full name"
                        value={form.full_name}
                        onChange={(event) =>
                          updateField(
                            "full_name",
                            event.target.value
                          )
                        }
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="company_name"
                        className="form-label"
                      >
                        Organisation / Business *
                      </label>

                      <input
                        id="company_name"
                        type="text"
                        autoComplete="organization"
                        required
                        maxLength={200}
                        className="form-control"
                        placeholder="Organisation name"
                        value={form.company_name}
                        onChange={(event) =>
                          updateField(
                            "company_name",
                            event.target.value
                          )
                        }
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="form-label"
                      >
                        Email address *
                      </label>

                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={254}
                        className="form-control"
                        placeholder="name@company.com"
                        value={form.email}
                        onChange={(event) =>
                          updateField(
                            "email",
                            event.target.value
                          )
                        }
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="form-label"
                      >
                        Phone number
                      </label>

                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        maxLength={50}
                        className="form-control"
                        placeholder="+234"
                        value={form.phone}
                        onChange={(event) =>
                          updateField(
                            "phone",
                            event.target.value
                          )
                        }
                      />
                    </div>
                  </div>

                  {/* WEBSITE */}

                  <div>
                    <label
                      htmlFor="website"
                      className="form-label"
                    >
                      Organisation website
                    </label>

                    <input
                      id="website"
                      type="url"
                      autoComplete="url"
                      maxLength={500}
                      className="form-control"
                      placeholder="https://"
                      value={form.website}
                      onChange={(event) =>
                        updateField(
                          "website",
                          event.target.value
                        )
                      }
                    />
                  </div>

                  {/* CAMPAIGN DETAILS */}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="advertising_type"
                        className="form-label"
                      >
                        Advertising type *
                      </label>

                      <select
                        id="advertising_type"
                        required
                        className="form-control"
                        value={form.advertising_type}
                        onChange={(event) =>
                          updateField(
                            "advertising_type",
                            event.target.value
                          )
                        }
                      >
                        <option value="">
                          Select advertising type
                        </option>

                        {advertisingTypes.map((option) => (
                          <option
                            key={option.value}
                            value={option.value}
                          >
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferred_placement"
                        className="form-label"
                      >
                        Preferred placement
                      </label>

                      <select
                        id="preferred_placement"
                        className="form-control"
                        value={form.preferred_placement}
                        onChange={(event) =>
                          updateField(
                            "preferred_placement",
                            event.target.value
                          )
                        }
                      >
                        <option value="">
                          Select placement
                        </option>

                        {placementOptions.map((option) => (
                          <option
                            key={option}
                            value={option}
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="estimated_budget"
                        className="form-label"
                      >
                        Estimated campaign budget
                      </label>

                      <select
                        id="estimated_budget"
                        className="form-control"
                        value={form.estimated_budget}
                        onChange={(event) =>
                          updateField(
                            "estimated_budget",
                            event.target.value
                          )
                        }
                      >
                        <option value="">
                          Select estimated budget
                        </option>

                        {budgetOptions.map((option) => (
                          <option
                            key={option}
                            value={option}
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="campaign_duration"
                        className="form-label"
                      >
                        Campaign duration
                      </label>

                      <select
                        id="campaign_duration"
                        className="form-control"
                        value={form.campaign_duration}
                        onChange={(event) =>
                          updateField(
                            "campaign_duration",
                            event.target.value
                          )
                        }
                      >
                        <option value="">
                          Select duration
                        </option>

                        {durationOptions.map((option) => (
                          <option
                            key={option}
                            value={option}
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {form.advertising_type ===
                    "custom_campaign" && (
                    <div className="border border-line bg-primary-soft p-4 text-xs leading-relaxed text-ink-secondary">
                      For featured or sponsored event listings,
                      include your event title, planned date
                      and event submission reference, if
                      available. You do not need to select a
                      banner placement unless you also want
                      a display advertisement.
                    </div>
                  )}

                  {/* MESSAGE */}

                  <div>
                    <label
                      htmlFor="message"
                      className="form-label"
                    >
                      Tell us about your campaign *
                    </label>

                    <textarea
                      id="message"
                      required
                      minLength={5}
                      maxLength={5000}
                      rows={6}
                      className="form-control resize-y"
                      placeholder="Describe your advertising objectives, target audience and any specific requirements..."
                      value={form.message}
                      onChange={(event) =>
                        updateField(
                          "message",
                          event.target.value
                        )
                      }
                    />

                    <p className="mt-2 text-right text-[10px] text-ink-muted">
                      {form.message.length}/5000
                    </p>
                  </div>

                  {/* PRIVACY */}

                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(event) =>
                        setConsent(event.target.checked)
                      }
                      className="mt-1 h-4 w-4 shrink-0 accent-primary"
                    />

                    <span className="text-xs leading-relaxed text-ink-secondary">
                      I acknowledge the{" "}

                      <Link
                        href="/privacy-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-primary underline"
                      >
                        Privacy Policy
                      </Link>

                      {" "}and agree that BDI may use
                      the information provided to respond
                      to this advertising enquiry.
                    </span>
                  </label>

                  {/* ERROR */}

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                    >
                      <AlertCircle
                        size={18}
                        className="shrink-0"
                      />

                      {error}
                    </div>
                  )}

                  {/* SUBMIT */}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-3 bg-primary px-6 py-4 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2
                          size={18}
                          className="animate-spin"
                        />

                        Submitting enquiry...
                      </>
                    ) : (
                      <>
                        Submit advertising enquiry

                        <ArrowRight size={17} />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[11px] leading-relaxed text-ink-muted">
                    Submitting an enquiry does not constitute
                    a binding advertising agreement or
                    payment obligation.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM NOTICE */}

      <section className="border-t border-line bg-white">
        <div className="site-container py-7">
          <p className="text-xs leading-relaxed text-ink-muted">
            Bauchi State Development Initiative (BDI)
            operates as an independent development
            initiative. Advertising and commercial
            partnerships do not imply endorsement by the
            Bauchi State Government or any other public
            institution.
          </p>
        </div>
      </section>
    </div>
  );
}