import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";

import {
  GrowthExplorer,
  PlanningAmbitions,
  type OutlookMetric,
} from "@/components/DevelopmentOutlook";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About BDI",
  description:
    "Learn about the Bauchi State Development Initiative, led by ELI7 Foundation with strategic support from MX2 Extension ENT., advancing economic transformation, inclusive development, enterprise and investment opportunities in Bauchi State.",
};

// ======================================================
// DEVELOPMENT AREAS
// ======================================================

const developmentAreas = [
  "Medical and Healthcare",
  "Research into African Medicine",
  "Security and Community Development",
  "Technology and Digital Innovation",
  "Industries and Manufacturing",
  "Infrastructure and Roads",
  "Tourism and Hospitality",
  "Sustainable Revenue Generation",
  "Media and Communications",
  "Humanitarian and Development Partnerships",
  "Urban and Modern Development",
  "Businesses and Commerce",
];

// ======================================================
// DEVELOPMENT FRAMEWORK
// ======================================================

const phases = [
  {
    title: "Land Mapping and Digital Structuring",
    description:
      "Developing a proposed framework for land classification, sector mapping and digitally supported development planning.",
  },
  {
    title: "Legal Alignment and Governance",
    description:
      "Promoting appropriate institutional engagement, regulatory alignment and responsible governance throughout the development process.",
  },
  {
    title: "Strategic Public Awareness",
    description:
      "Engaging communities, institutions, businesses and development partners through informed communication and consultation.",
  },
  {
    title: "Early Mover Sector Activation",
    description:
      "Identifying priority sectors and practical opportunities capable of creating initial development momentum.",
  },
  {
    title: "Infrastructure and Migration",
    description:
      "Supporting the development of essential infrastructure and creating conditions that encourage the movement of talent, businesses and resources.",
  },
  {
    title: "Investor Adoption and Development",
    description:
      "Facilitating engagement with prospective investors and institutions interested in identified development opportunities.",
  },
  {
    title: "Continuous Development and Reinvestment",
    description:
      "Encouraging a long-term cycle of growth, evaluation, reinvestment and expansion.",
  },
];

// ======================================================
// DEVELOPMENT MEASUREMENT
// ======================================================

const measurementAreas = [
  {
    title: "Economic productivity",
    description:
      "Changes in economic output, productive activity, value creation and diversification across strategic sectors.",
  },
  {
    title: "Investment mobilisation",
    description:
      "Verified capital commitments, productive investment activity and implementation of identified development opportunities.",
  },
  {
    title: "Employment and enterprise",
    description:
      "Sustainable jobs, business formation, entrepreneurship, enterprise growth and income-generating opportunities.",
  },
  {
    title: "Human development",
    description:
      "Access to education, healthcare, skills development and opportunities that improve individual and community wellbeing.",
  },
  {
    title: "Inclusion and accessibility",
    description:
      "Meaningful participation of women, young people, persons with disabilities and underserved communities.",
  },
  {
    title: "Institutional and infrastructure development",
    description:
      "Progress in institutional collaboration, infrastructure, digital systems and practical development frameworks.",
  },
];

// ======================================================
// PLATFORM DIRECTORY
// ======================================================

const platformLinks = [
  {
    title: "Investment research and proposed opportunities",
    href: "/investment-map",
  },
  {
    title: "Employment and career opportunities",
    href: "/careers",
  },
  {
    title: "Development projects and initiatives",
    href: "/projects",
  },
  {
    title: "Community and institutional events",
    href: "/events",
  },
  {
    title: "Innovation and enterprise development",
    href: "/innovation",
  },
  {
    title: "Humanitarian development and impact",
    href: "/impact",
  },
];

// ======================================================
// ABOUT BDI
// ======================================================

export default async function AboutBDI() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("stats")
    .select(
      "metric_key, value, prefix, suffix, label"
    )
    .not("metric_key", "is", null)
    .order("sort_order");

  const metrics: OutlookMetric[] = data || [];

  if (error) {
    console.warn(
      "BDI development outlook:",
      error.message
    );
  }

  return (
    <main className="overflow-x-hidden bg-[#f7f5ef] text-gray-700">

      {/* =============================================
          PAGE INTRODUCTION
      ============================================= */}

      <section className="mx-auto max-w-7xl px-6 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
        <h1 className="mb-8 font-serif text-4xl leading-tight text-primary-dark sm:text-5xl lg:text-6xl">
          About BDI
        </h1>

        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <h2 className="max-w-2xl font-serif text-2xl leading-tight text-primary-dark sm:text-3xl lg:text-4xl">
              Building the Future of Bauchi State
            </h2>

            <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-gray-600 sm:text-base">
              <p>
                The Bauchi State Development Initiative
                (BDI) is a long-term development
                initiative led by Extend Love Initiative
                Humanitarian Foundation (ELI7 Foundation),
                with strategic, entrepreneurial, digital
                and implementation support from
                MX2 Extension ENT.
              </p>

              <p>
                Our purpose is to help unlock the
                economic, social, technological and
                human potential of Bauchi State through
                research, investment facilitation,
                innovation, institutional collaboration
                and sustainable community development.
              </p>

              <p>
                We believe Bauchi possesses the
                resources, talent and strategic
                opportunities necessary to become
                a stronger centre for enterprise,
                education, investment and sustainable
                development within Nigeria and across Africa.
              </p>

              <p>
                BDI is not limited to attracting
                investment. Our broader ambition
                is to contribute to an environment
                in which businesses can grow,
                communities can prosper, individuals
                can access meaningful opportunities
                and institutions can support sustainable
                development.
              </p>

              <p>
                Our work brings together people,
                businesses, public institutions and
                development organisations around a
                shared commitment to long-term progress.
              </p>
            </div>

            <Link
              href="#development-outlook"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Explore our development outlook
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <figure className="min-w-0">
            <div className="relative aspect-[5/4] overflow-hidden bg-[#e5e9df]">
              <Image
                src="https://res.cloudinary.com/drnrbfltr/image/upload/v1796099504/4c636da5-5861-4b0e-8caa-f6b376e0742a.png"
                alt="Bauchi State Development Initiative team"
                fill
                unoptimized
                priority
                sizes="(max-width:1024px) 100vw,45vw"
                className="object-cover"
              />
            </div>
          </figure>
        </div>
      </section>

      {/* =============================================
          VISION AND MISSION
      ============================================= */}

      <section className="bg-[#eaf0e8]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="mb-5 font-serif text-3xl text-primary-dark">
              Our Vision
            </h2>

            <p className="font-serif text-xl leading-[1.6] text-primary-dark sm:text-2xl">
              To build a globally recognised Bauchi
              State that attracts investment, creates
              opportunities, empowers people and
              serves as a leading example of sustainable
              and inclusive development in Africa.
            </p>
          </div>

          <div>
            <h2 className="mb-5 font-serif text-3xl text-primary-dark">
              Our Mission
            </h2>

            <div className="space-y-4 text-[15px] leading-[1.9] text-gray-600">
              <p>
                To advance the long-term development
                of Bauchi State by connecting individuals,
                businesses, investors, communities,
                public institutions and development
                partners through practical initiatives
                that create lasting economic and social value.
              </p>

              <p>
                We seek to expand employment opportunities,
                strengthen entrepreneurship, encourage
                innovation, improve access to education
                and support meaningful participation
                in the economy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          DEVELOPMENT OUTLOOK
      ============================================= */}

      <section
        id="development-outlook"
        className="scroll-mt-36 border-b border-gray-300/60"
      >
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="grid items-start gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
                Our long-term ambition
              </p>

              <h2 className="font-serif text-3xl leading-tight text-primary-dark sm:text-4xl">
                BDI Development Outlook
              </h2>

              <p className="mt-5 font-serif text-xl leading-relaxed text-primary-dark sm:text-2xl">
                Building a more productive, competitive,
                resilient and inclusive Bauchi.
              </p>
            </div>

            <div className="space-y-5 text-[15px] leading-[1.9] text-gray-600 sm:text-base">
              <p>
                The Bauchi State Development Initiative
                seeks to contribute to a transformational
                expansion of Bauchi's economic and social
                potential through strategic planning,
                productive investment, innovation,
                human capital development and institutional
                collaboration.
              </p>

              <p>
                Our development outlook is shaped by
                BDI's own strategic framework, development
                priorities, research, engagement with
                institutions and the complementary
                work of organisations within our
                development ecosystem.
              </p>

              <p>
                Rather than approaching development
                as a collection of isolated activities,
                BDI seeks to establish interconnected
                systems through which enterprise,
                investment, education, infrastructure,
                technology and humanitarian development
                can reinforce one another.
              </p>

              <p>
                Our economic expansion ambition reflects
                the scale of transformation we seek
                to explore through sustained development.
                The scenarios presented below provide
                a mathematical illustration of the
                growth required to reach such ambitions.
              </p>

              <p>
                They are not commitments of economic
                performance and will require further
                research, credible baseline information,
                sector-specific feasibility studies and
                continuous evaluation.
              </p>
            </div>
          </div>

          {/* INTERACTIVE SUPABASE-POWERED MODEL */}

          <div className="mt-10">
            <GrowthExplorer metrics={metrics} />
          </div>

          {/* DEVELOPMENT TARGETS */}

          <div className="mt-12 grid gap-6 border-b border-gray-300/60 pb-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <h3 className="font-serif text-2xl leading-tight text-primary-dark sm:text-3xl">
                Investment, Employment and Enterprise Ambitions
              </h3>

              <p className="mt-4 text-sm leading-[1.85] text-gray-600">
                BDI's initial and stretch development
                ambitions provide a proposed framework
                for research, strategic engagement,
                investment mobilisation and the
                identification of opportunities.
              </p>

              <p className="mt-4 text-sm leading-[1.85] text-gray-600">
                The intention is to continually evaluate
                these ambitions as practical opportunities,
                resources and development conditions evolve.
              </p>
            </div>

            <PlanningAmbitions metrics={metrics} />
          </div>

          {/* EXISTING DEVELOPMENT FOUNDATIONS */}

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <h3 className="font-serif text-2xl leading-tight text-primary-dark sm:text-3xl">
              Establishing the Foundations for Development
            </h3>

            <div className="space-y-5 text-[15px] leading-[1.9] text-gray-600">
              <p>
                BDI's development approach begins
                with the creation of systems that
                make information more accessible,
                opportunities more visible and
                collaboration between individuals,
                institutions and businesses more practical.
              </p>

              <p>
                Our platform brings together proposed
                investment opportunities, development
                information, research, employment
                listings, community events, project
                information and institutional
                communications.
              </p>

              <p>
                Through ELI7 Foundation, MX2 Extension ENT.
                and FindOneCampus, we seek to connect
                these systems with humanitarian initiatives,
                entrepreneurial support, digital participation
                and employment opportunities.
              </p>

              <div className="divide-y divide-gray-200 border-y border-gray-200">
                {platformLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center justify-between gap-4 py-4 text-sm font-medium text-primary"
                  >
                    <span className="group-hover:underline">
                      {item.title}
                    </span>

                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* MEASURING DEVELOPMENT */}

          <div className="mt-12 border-t border-gray-300/60 pt-10">
            <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div>
                <h3 className="font-serif text-2xl leading-tight text-primary-dark sm:text-3xl">
                  How We Intend to Measure Development
                </h3>

                <p className="mt-4 text-[15px] leading-[1.9] text-gray-600">
                  Development must produce meaningful
                  and measurable outcomes for people,
                  businesses, communities and institutions.
                  Our intention is to continually assess
                  progress while distinguishing proposed
                  ambitions from verified results.
                </p>
              </div>

              <div className="divide-y divide-gray-300/60 border-y border-gray-300/60">
                {measurementAreas.map((item) => (
                  <div
                    key={item.title}
                    className="py-5 first:pt-4"
                  >
                    <h4 className="font-semibold text-primary-dark">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          DEVELOPMENT FOCUS
      ============================================= */}

      <section
        id="development-focus"
        className="mx-auto max-w-7xl scroll-mt-36 px-6 py-12 sm:px-8 sm:py-16"
      >
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="font-serif text-3xl leading-tight text-primary-dark sm:text-4xl">
              Our Development Focus
            </h2>

            <p className="mt-5 text-[15px] leading-[1.9] text-gray-600">
              BDI takes a multidisciplinary approach
              to development, recognising that economic
              growth, infrastructure, innovation and
              human development are interconnected.
            </p>

            <p className="mt-4 text-[15px] leading-[1.9] text-gray-600">
              Our strategic areas of interest reflect
              the need for a more productive, inclusive
              and sustainable regional economy.
            </p>

            <Link
              href="/investments"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Explore Investment Sectors
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ul className="grid content-start gap-x-10 gap-y-4 text-[15px] leading-relaxed text-gray-700 sm:grid-cols-2">
            {developmentAreas.map((area) => (
              <li
                key={area}
                className="flex items-start gap-3"
              >
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                />

                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* INVESTMENT AND ECONOMIC DEVELOPMENT */}

        <div className="mt-12 border-t border-gray-300/60 pt-8">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <h3 className="font-serif text-2xl text-primary-dark sm:text-3xl">
              Investment and Economic Development
            </h3>

            <div className="space-y-4 text-[15px] leading-[1.9] text-gray-600">
              <p>
                BDI seeks to promote Bauchi State's
                economic potential by identifying
                development opportunities, publishing
                research and facilitating engagement
                with prospective investors,
                entrepreneurs and institutions.
              </p>

              <p>
                Areas of interest include agriculture,
                solid minerals, technology, manufacturing,
                education, tourism, renewable energy,
                housing, healthcare, infrastructure
                and small business development.
              </p>

              <p>
                Through the BDI Investment Map,
                we present identified opportunities
                and proposed development frameworks
                for consideration, research and
                further engagement.
              </p>

              <p>
                Our investment-related work is intended
                to complement the wider objectives of
                employment creation, regional productivity,
                social development and sustainable enterprise.
              </p>

              <Link
                href="/investment-map"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Explore the Investment Map
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          STRATEGIC DEVELOPMENT FRAMEWORK
      ============================================= */}

      <section
        id="strategic-framework"
        className="relative isolate scroll-mt-36 overflow-hidden bg-primary-dark text-white"
      >
        <Globe2
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 -z-10 h-[520px] w-[520px] text-white/[0.035]"
          strokeWidth={0.7}
        />

        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <h2 className="max-w-md font-serif text-3xl leading-tight text-white sm:text-4xl">
                Our Strategic Development Framework
              </h2>

              <p className="mt-5 text-[15px] leading-[1.9] text-white/75">
                BDI's proposed seven-phase development
                model provides a structured approach
                to research, institutional engagement,
                economic activation and long-term development.
              </p>

              <p className="mt-4 text-[15px] leading-[1.9] text-white/75">
                The framework emphasises careful planning,
                collaboration, accountability and
                sustainable progress rather than
                isolated short-term activities.
              </p>

              <h3 className="mt-8 font-serif text-xl text-white">
                Strategic Land and Sector Mapping
              </h3>

              <p className="mt-3 text-[15px] leading-[1.9] text-white/75">
                A foundational element of the proposed
                framework is the development of a
                digitally supported approach to land
                classification and sector mapping.
              </p>

              <p className="mt-4 text-[15px] leading-[1.9] text-white/75">
                Such an approach is intended to assist
                organised planning and development
                decisions in consultation with relevant
                authorities, communities and institutional
                partners.
              </p>

              <p className="mt-4 text-[15px] leading-[1.9] text-white/75">
                Implementation of the framework will
                depend on practical feasibility,
                institutional cooperation, available
                resources and ongoing evaluation.
              </p>
            </div>

            <ol className="list-decimal space-y-6 pl-6 marker:font-semibold marker:text-[#D4AF37]">
              {phases.map((phase) => (
                <li
                  key={phase.title}
                  className="pl-2"
                >
                  <h3 className="text-base font-semibold leading-relaxed text-white sm:text-lg">
                    {phase.title}
                  </h3>

                  <p className="mt-2 text-sm leading-[1.85] text-white/70">
                    {phase.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* =============================================
          WORKING ALONGSIDE PUBLIC INSTITUTIONS
      ============================================= */}

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className="font-serif text-3xl leading-tight text-primary-dark sm:text-4xl">
            Working Alongside Public Institutions
          </h2>

          <div className="space-y-4 text-[15px] leading-[1.9] text-gray-600">
            <p>
              BDI seeks to complement the broader
              development aspirations of Bauchi State
              through responsible engagement with
              government institutions, the private sector,
              civil society and local communities.
            </p>

            <p>
              Our objectives reflect BDI's independent
              development vision, including economic
              growth, infrastructure development,
              employment, youth empowerment, digital
              transformation, investment promotion
              and improved living standards.
            </p>

            <p>
              We recognise that meaningful regional
              development requires cooperation between
              institutions and communities. BDI welcomes
              constructive engagement that contributes
              to practical and sustainable outcomes.
            </p>

            <p>
              BDI operates as an independent development
              initiative and seeks collaboration without
              assuming the regulatory or statutory
              responsibilities of government authorities.
            </p>
          </div>
        </div>
      </section>

      {/* =============================================
          HUMANITARIAN AND INCLUSIVE DEVELOPMENT
      ============================================= */}

      <section className="bg-[#eaf0e8]">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <h2 className="font-serif text-3xl leading-tight text-primary-dark sm:text-4xl">
                Humanitarian Action and Inclusive Development
              </h2>

              <p className="mt-5 font-serif text-xl leading-relaxed text-primary-dark sm:text-2xl">
                Building an inclusive economy,
                leaving no one behind.
              </p>
            </div>

            <div className="space-y-5 text-[15px] leading-[1.9] text-gray-600">
              <p>
                Development goes beyond infrastructure,
                investment and commercial growth.
                It must also improve lives, protect
                human dignity and create opportunities
                for people who are often excluded from
                economic participation.
              </p>

              <p>
                Through ELI7 Foundation, our
                humanitarian and community development
                work places particular emphasis on
                the empowerment of women and girls,
                disability inclusion, education,
                menstrual health, skills development
                and support for underserved communities.
              </p>

              <p>
                The collaboration between BDI,
                ELI7 Foundation and FindOneCampus
                seeks to connect humanitarian
                support with practical economic
                opportunities, helping individuals
                gain skills, access employment,
                pursue entrepreneurship and
                participate more meaningfully
                in the economy.
              </p>

              <p>
                Our approach recognises that inclusion
                is not separate from economic development.
                It is an essential part of building
                a prosperous, equitable and
                sustainable society.
              </p>

              <Link
                href="/impact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Explore Our Impact
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          ORGANISATIONAL ECOSYSTEM
      ============================================= */}

      <section
        id="development-ecosystem"
        className="mx-auto max-w-7xl scroll-mt-36 px-6 py-12 sm:px-8 sm:py-16"
      >
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="font-serif text-3xl leading-tight text-primary-dark sm:text-4xl">
              Our Development Ecosystem
            </h2>

            <p className="mt-5 text-[15px] leading-[1.9] text-gray-600">
              Our collective approach brings together
              humanitarian development, economic
              strategy, entrepreneurship and digital
              innovation through complementary
              organisational roles.
            </p>

            <p className="mt-4 text-[15px] leading-[1.9] text-gray-600">
              Together, these capabilities provide
              a foundation through which social
              development initiatives can connect
              with enterprise, employment,
              information access and practical
              economic participation.
            </p>
          </div>

          <div className="divide-y divide-gray-300/60 border-y border-gray-300/60">
            {/* ELI7 FOUNDATION */}

            <div className="py-7 first:pt-5">
              <h3 className="font-serif text-2xl text-primary-dark">
                ELI7 Foundation
              </h3>

              <p className="mt-1 text-sm font-medium text-gray-500">
                Extend Love Initiative Humanitarian Foundation
              </p>

              <p className="mt-4 text-[15px] leading-[1.9] text-gray-600">
                ELI7 Foundation is the primary
                organisation leading BDI's humanitarian
                and community development direction.
                Its work advances human dignity,
                women and girls' empowerment,
                disability inclusion, education
                and sustainable community development.
              </p>

              <p className="mt-3 text-[15px] leading-[1.9] text-gray-600">
                Through humanitarian programmes,
                community engagement and partnerships,
                ELI7 Foundation seeks to ensure that
                the wider economic development process
                remains people-centred and inclusive.
              </p>

              <a
                href="https://www.eli7foundation.org"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Visit ELI7 Foundation
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* MX2 EXTENSION ENT. */}

            <div className="py-7">
              <h3 className="font-serif text-2xl text-primary-dark">
                MX2 Extension ENT.
              </h3>

              <p className="mt-4 text-[15px] leading-[1.9] text-gray-600">
                MX2 Extension ENT. provides complementary
                strategic, entrepreneurial and
                technological capabilities that
                support the development and
                implementation of selected initiatives.
              </p>

              <p className="mt-3 text-[15px] leading-[1.9] text-gray-600">
                Its role contributes to business
                development, digital innovation
                and the creation of practical
                systems that support sustainable
                economic participation.
              </p>

              <p className="mt-3 text-[15px] leading-[1.9] text-gray-600">
                These capabilities support the
                translation of development ideas
                into practical platforms, enterprise
                opportunities and proposed
                implementation frameworks.
              </p>
            </div>

            {/* FINDONECAMPUS */}

            <div className="py-7">
              <h3 className="font-serif text-2xl text-primary-dark">
                FindOneCampus
              </h3>

              <p className="mt-4 text-[15px] leading-[1.9] text-gray-600">
                FindOneCampus is a digital platform
                developed by MX2 Extension ENT.
                to connect individuals, businesses,
                customers and service providers
                with meaningful economic opportunities.
              </p>

              <p className="mt-3 text-[15px] leading-[1.9] text-gray-600">
                Within the wider development ecosystem,
                FindOneCampus supports digital
                economic participation, entrepreneurship,
                access to markets and income-generating
                opportunities.
              </p>

              <p className="mt-3 text-[15px] leading-[1.9] text-gray-600">
                Its role contributes to BDI's ambition
                of connecting skills, services,
                businesses and individuals with
                opportunities for sustainable
                economic participation.
              </p>

              <a
                href="https://www.findoncampus.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Visit FindOneCampus
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          LONG-TERM COMMITMENT
      ============================================= */}

      <section className="border-t border-gray-300/60">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
          <div className="max-w-4xl">
            <h2 className="font-serif text-3xl text-primary-dark sm:text-4xl">
              Our Long-Term Commitment
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.9] text-gray-600 sm:text-base">
              <p>
                BDI is committed to building systems,
                partnerships and opportunities that
                can continue to serve future generations.
              </p>

              <p>
                We believe the sustainable development
                of Bauchi State requires thoughtful
                planning, informed research,
                institutional collaboration,
                innovation and consistent action.
              </p>

              <p>
                Our ambition is to contribute to
                a Bauchi State that is economically
                competitive, socially inclusive
                and recognised for the opportunities
                it creates for its people.
              </p>

              <p>
                We intend to continually refine our
                development framework as research
                progresses, partnerships expand
                and measurable outcomes become available.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href="/firm/team"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Our Leadership
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Projects and Initiatives
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/investment-map"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Investment Map
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          PARTNERSHIP
      ============================================= */}

      <section className="relative isolate overflow-hidden bg-primary-dark text-white">
        <Globe2
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-20 -z-10 h-72 w-72 text-white/[0.045]"
          strokeWidth={0.7}
        />

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-10 sm:px-8 sm:py-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-serif text-3xl text-white sm:text-4xl">
              Partner With BDI
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
              We welcome engagement with investors,
              businesses, public institutions,
              humanitarian organisations and
              development partners committed
              to sustainable progress.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-3 self-start bg-accent px-7 py-4 text-sm font-semibold text-primary-dark transition-colors hover:bg-accent-light lg:self-auto"
          >
            Get in Touch
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}