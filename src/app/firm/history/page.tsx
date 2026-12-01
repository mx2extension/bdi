
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedCounter from "@/components/AnimatedCounter";

export const metadata: Metadata = {
  title: "Our History",
  description:
    "Discover the journey of the Bauchi State Development Initiative, an initiative owned by ELI7 Foundation and strengthened through strategic collaboration with MX2 Extension ENT.",
};

const timeline = [
  {
    phase: "Phase 1",
    title: "The Genesis — MX2 Extension ENT.",
    description:
      "The journey of innovation and digital development began with the establishment of MX2 Extension ENT., an organisation built around a conviction that technology, innovative solutions, and properly structured systems can solve real problems and create lasting value. From its earliest days, MX2 Extension ENT. focused on building digital platforms and solutions designed to connect people, businesses, and opportunities, particularly in underserved regions.",
    highlight:
      "An early foundation of technology, innovation, and digital solutions.",
  },
  {
    phase: "Phase 2",
    title: "FindOne Campus — Connecting Talent to Opportunity",
    description:
      "One of the initiatives developed within the wider MX2 ecosystem was FindOne Campus — a digital platform built to connect students, graduates, job seekers, professionals, employers, and service providers. The platform was developed to address a critical gap: the disconnect between talented individuals and the opportunities that could change their lives. Through FindOne Campus, users can discover jobs, access scholarships, find internships, explore training, and connect with skilled professionals.",
    highlight:
      "A digital initiative bridging workforce development and economic opportunity.",
  },
  {
    phase: "Phase 3",
    title: "Extend Love Initiative Foundation — Compassion in Action",
    description:
      "Recognising that sustainable development must go beyond technology, infrastructure, and investment to include human welfare, the Extend Love Initiative Foundation (ELI7 Foundation) was established with a commitment to humanitarian service and community development. Through its programmes, the Foundation works to support vulnerable communities, promote inclusion, improve lives, and create meaningful social impact. Its outreach activities, including programmes within Bauchi State, reflect a belief that lasting development must place people and their wellbeing at the centre.",
    highlight:
      "A humanitarian institution committed to community development and lasting social impact.",
  },
  {
    phase: "Phase 4",
    title: "The Birth of BDI — An Initiative of ELI7 Foundation",
    description:
      "With a growing understanding of Bauchi State's economic potential, development needs, natural resources, and opportunities, the need for a structured, long-term development initiative became clear. The Bauchi State Development Initiative (BDI) was established under the ownership and institutional leadership of ELI7 Foundation. To strengthen its capacity for innovation, technology, digital infrastructure, and strategic implementation, BDI works in collaboration with MX2 Extension ENT. This partnership brings together ELI7 Foundation's institutional ownership and development mission with MX2 Extension ENT.'s technology and innovation capabilities. BDI was conceived as a long-term vehicle for transformation, not a temporary project.",
    highlight:
      "BDI established as an ELI7 Foundation initiative, strengthened through strategic collaboration with MX2 Extension ENT.",
  },
  {
    phase: "Phase 5",
    title: "The Strategic Framework Takes Shape",
    description:
      "Under the leadership and ownership of ELI7 Foundation, BDI developed its 7-Phase Development Model — a controlled, strategically phased approach to transforming Bauchi State. The model progresses from Land Mapping and Digital Structuring, through Legal Alignment, Controlled Public Awareness, Early Mover Sector Activation, Infrastructure and Migration, Investor Adoption and Reveal, and ultimately a Continuous Development Flywheel. Alongside this, the Strategic Land Zoning and Sector Mapping Platform was conceived — a comprehensive system to survey, zone, classify, and digitally structure land for intelligent, future-ready development. Technology and implementation collaboration with MX2 Extension ENT. supports the development of these strategic systems.",
    highlight:
      "A structured development framework designed for controlled, sustainable transformation.",
  },
  {
    phase: "Phase 6",
    title: "Defining the Development Focus",
    description:
      "BDI articulated its comprehensive development focus areas spanning top-notch healthcare, research into African medicine, security integration, technology development, industries and factories, infrastructure and roads, tourism and hospitality, revenue generation, media and communications, NGO and development partner collaboration, modernisation, and businesses and commerce. Each area was identified not in isolation, but as part of an interconnected system where progress in one sector accelerates progress in others.",
    highlight:
      "12 interconnected focus areas forming a holistic development blueprint.",
  },
  {
    phase: "Present",
    title: "Building Systems, Not Just Projects",
    description:
      "BDI continues to advance its mission under the ownership and institutional direction of ELI7 Foundation, working alongside strategic partners, including MX2 Extension ENT. The initiative promotes investment and development across agriculture, technology, manufacturing, education, tourism, healthcare, renewable energy, and other critical sectors. Through its ecosystem — encompassing economic development, investment promotion, technology, employment, entrepreneurship, community outreach, humanitarian support, digital innovation, commerce, and youth empowerment — BDI is building systems, partnerships, platforms, and opportunities designed to serve future generations.",
    highlight:
      "An active, Foundation-led development initiative building partnerships and opportunities for the long term.",
  },
];

const milestones = [
  { number: 7, label: "Phase Strategic Model" },
  { number: 12, label: "Development Focus Areas" },
  { number: 11, label: "Investment Sectors" },
  { number: 10, label: "Ecosystem Pillars" },
];

export default function HistoryPage() {
  return (
    <main className="pb-24">
      {/* Hero */}
      <div className="pt-32 min-h-[40vh] pb-20 relative bg-primary-dark flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90 to-transparent z-10"></div>

        <div className="absolute inset-0 z-[1] opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80"
            alt="History"
            fill
            className="object-cover"
            unoptimized
          />
        </div>

        <div className="container mx-auto px-6 relative z-20">
          <span className="text-accent text-xs font-semibold uppercase tracking-widest">
            The Journey
          </span>

          <h1 className="font-serif text-6xl text-white mt-4">
            Our History
          </h1>

          <p className="text-white/70 text-lg mt-4 max-w-xl">
            From a commitment to humanitarian service and community development
            to a structured framework for unlocking the full potential of
            Bauchi State.
          </p>
        </div>
      </div>

      {/* Intro */}
      <section className="container mx-auto px-6 py-24 max-w-4xl">
        <div className="reveal-on-scroll">
          <p className="text-gray-600 leading-relaxed text-lg mb-6">
            The story of the Bauchi State Development Initiative is rooted in
            the vision of the Extend Love Initiative Foundation (ELI7
            Foundation), the institution that owns and provides the
            institutional direction for BDI. The Foundation believes that
            Bauchi State possesses the resources, talent, strategic location,
            and opportunities required to become one of Africa&apos;s leading
            centres for investment, innovation, and sustainable development.
          </p>

          <p className="text-gray-600 leading-relaxed text-lg mb-6">
            While ELI7 Foundation provides BDI&apos;s ownership, leadership,
            and development direction, it recognises the importance of
            collaboration in achieving its mission. This is why BDI works
            alongside MX2 Extension ENT., drawing on its experience in
            technology, digital platforms, innovation, and systems development.
          </p>

          <p className="text-gray-600 leading-relaxed text-lg">
            Together, through strategic collaboration, institutional
            commitment, partnerships, and practical development initiatives,
            the vision is to build systems and opportunities that serve
            Bauchi State and future generations.
          </p>
        </div>
      </section>

      {/* Milestones Strip */}
      <section className="bg-primary">
        <div className="container mx-auto px-6 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {milestones.map((m, i) => (
            <div
              key={m.label}
              className="reveal-on-scroll text-center"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="font-serif text-5xl text-white">
                <AnimatedCounter target={m.number} />
              </div>

              <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mt-2">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="container mx-auto px-6 py-24 max-w-4xl">
        <div className="reveal-on-scroll mb-16">
          <span className="text-accent text-xs font-semibold uppercase tracking-widest">
            How We Got Here
          </span>

          <h2 className="font-serif text-3xl text-gray-900 mt-3">
            The Evolution
          </h2>
        </div>

        <div className="relative border-l-2 border-gray-200 ml-6 space-y-16">
          {timeline.map((item, i) => (
            <div
              key={item.phase}
              className="reveal-on-scroll"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="relative pl-10">
                <div
                  className={`absolute -left-[25px] top-1 w-4 h-4 rounded-full border-4 border-white shadow-sm ${
                    i === timeline.length - 1
                      ? "bg-accent"
                      : "bg-primary"
                  }`}
                ></div>

                <div
                  className={`p-8 border bg-white transition-shadow duration-300 hover:shadow-lg ${
                    i === timeline.length - 1
                      ? "border-accent"
                      : "border-gray-100"
                  }`}
                >
                  <span className="block text-accent text-xs font-semibold uppercase tracking-widest mb-2">
                    {item.phase}
                  </span>

                  <h3 className="font-serif text-2xl text-gray-900 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="bg-gray-50 px-4 py-3 border-l-4 border-primary">
                    <p className="text-sm text-gray-700 font-medium">
                      {item.highlight}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The Ecosystem and Strategic Partnerships */}
      <section className="bg-gray-50">
        <div className="container mx-auto px-6 py-20 max-w-4xl">
          <div className="reveal-on-scroll">
            <span className="text-accent text-xs font-semibold uppercase tracking-widest">
              The Foundation and Partnerships
            </span>

            <h2 className="font-serif text-3xl text-gray-900 mt-3 mb-6">
              The Ecosystem Supporting BDI
            </h2>

            <p className="text-gray-600 leading-relaxed mb-6">
              BDI is owned by ELI7 Foundation, which provides its institutional
              foundation, leadership, and development direction. The initiative
              also recognises that achieving its objectives requires strong
              partnerships and specialised capabilities.
            </p>

            <p className="text-gray-600 leading-relaxed mb-10">
              Through its strategic working relationship with MX2 Extension
              ENT., ELI7 Foundation can draw on technology, digital
              infrastructure, innovation, and implementation expertise.
              Together, these capabilities support the wider development
              vision while preserving the distinct roles and responsibilities
              of each organisation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* ELI7 Foundation */}
            <div className="reveal-on-scroll">
              <div className="bg-white p-8 border border-accent h-full">
                <div className="w-10 h-10 bg-accent/10 flex items-center justify-center rounded-sm mb-5">
                  <svg
                    className="w-5 h-5 text-accent"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                    />
                  </svg>
                </div>

                <span className="text-accent text-[10px] uppercase tracking-widest font-semibold">
                  Owner and Institutional Lead
                </span>

                <h3 className="font-serif text-xl text-gray-900 mb-3 mt-2">
                  Extend Love Initiative Foundation
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  ELI7 Foundation owns BDI and provides its institutional
                  leadership and development direction. Its commitment to
                  humanitarian service, community development, inclusion, and
                  sustainable impact provides the foundation for the
                  initiative&apos;s work.
                </p>
              </div>
            </div>

            {/* MX2 Extension ENT */}
            <div className="reveal-on-scroll" style={{ transitionDelay: "100ms" }}>
              <div className="bg-white p-8 border border-gray-100 h-full">
                <div className="w-10 h-10 bg-primary/10 flex items-center justify-center rounded-sm mb-5">
                  <svg
                    className="w-5 h-5 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 3h18v18H3z M8 8h8v8H8z M3 12h5m8 0h5M12 3v5m0 8v5"
                    />
                  </svg>
                </div>

                <span className="text-primary text-[10px] uppercase tracking-widest font-semibold">
                  Strategic Technology Partner
                </span>

                <h3 className="font-serif text-xl text-gray-900 mb-3 mt-2">
                  MX2 Extension ENT.
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  MX2 Extension ENT. works in collaboration with ELI7
                  Foundation and BDI, providing technology, digital platforms,
                  innovation, systems development, and implementation support
                  that contribute to the Foundation&apos;s wider development
                  objectives.
                </p>
              </div>
            </div>

            {/* FindOne Campus */}
            <div className="reveal-on-scroll" style={{ transitionDelay: "200ms" }}>
              <div className="bg-white p-8 border border-gray-100 h-full">
                <div className="w-10 h-10 bg-primary/10 flex items-center justify-center rounded-sm mb-5">
                  <svg
                    className="w-5 h-5 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342"
                    />
                  </svg>
                </div>

                <h3 className="font-serif text-xl text-gray-900 mb-3">
                  FindOne Campus
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  A digital platform developed within the wider technology
                  ecosystem, connecting students, graduates, job seekers,
                  professionals, employers, and service providers. It
                  contributes to workforce development and helps businesses
                  discover qualified talent.
                </p>
              </div>
            </div>

            {/* Extend Love Programmes */}
            <div className="reveal-on-scroll" style={{ transitionDelay: "300ms" }}>
              <div className="bg-white p-8 border border-gray-100 h-full">
                <div className="w-10 h-10 bg-accent/10 flex items-center justify-center rounded-sm mb-5">
                  <svg
                    className="w-5 h-5 text-accent"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                    />
                  </svg>
                </div>

                <h3 className="font-serif text-xl text-gray-900 mb-3">
                  Humanitarian and Community Programmes
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  Through ELI7 Foundation&apos;s humanitarian work, community
                  programmes are developed to support vulnerable populations,
                  promote social inclusion, and address important community
                  needs.
                </p>
              </div>
            </div>

            {/* Digital Commerce */}
            <div className="reveal-on-scroll" style={{ transitionDelay: "400ms" }}>
              <div className="bg-white p-8 border border-gray-100 h-full">
                <div className="w-10 h-10 bg-primary/10 flex items-center justify-center rounded-sm mb-5">
                  <svg
                    className="w-5 h-5 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25"
                    />
                  </svg>
                </div>

                <h3 className="font-serif text-xl text-gray-900 mb-3">
                  Digital Commerce Platform
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  Digital marketplace solutions within the wider technology
                  ecosystem, helping individuals and businesses advertise,
                  buy, sell, and connect through accessible digital platforms.
                </p>
              </div>
            </div>

            {/* Land Mapping */}
            <div className="reveal-on-scroll" style={{ transitionDelay: "500ms" }}>
              <div className="bg-white p-8 border border-gray-100 h-full">
                <div className="w-10 h-10 bg-accent/10 flex items-center justify-center rounded-sm mb-5">
                  <svg
                    className="w-5 h-5 text-accent"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z"
                    />
                  </svg>
                </div>

                <h3 className="font-serif text-xl text-gray-900 mb-3">
                  Land Zoning & Sector Mapping
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  A strategic BDI development framework for surveying,
                  zoning, classifying, and digitally structuring land to
                  support organised, intelligent, and future-ready development
                  across Bauchi State.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* The BDI Difference */}
      <section className="container mx-auto px-6 py-20 max-w-4xl">
        <div className="reveal-on-scroll">
          <span className="text-accent text-xs font-semibold uppercase tracking-widest">
            What Sets Us Apart
          </span>

          <h2 className="font-serif text-3xl text-gray-900 mt-3 mb-10">
            The BDI Difference
          </h2>
        </div>

        <div className="space-y-8">
          {[
            {
              title: "Owned by ELI7 Foundation, Built for the Long Term",
              description:
                "BDI is an initiative owned by ELI7 Foundation. Its institutional direction, development mission, and long-term objectives are anchored in the Foundation's commitment to meaningful and sustainable impact. It is designed as a long-term development system, not a time-bound project.",
            },
            {
              title: "Strategic Collaboration, Shared Capabilities",
              description:
                "BDI works with MX2 Extension ENT. as a strategic technology and implementation partner. This collaboration brings together the institutional leadership of ELI7 Foundation and the technology, digital innovation, and systems development capabilities of MX2 Extension ENT.",
            },
            {
              title: "A Development Mission Beyond Individual Projects",
              description:
                "BDI brings together economic transformation, humanitarian impact, investment promotion, technology, job creation, and community development. Its mission is to contribute to a better quality of life and sustainable opportunities for the people of Bauchi State.",
            },
            {
              title: "Controlled Phases, Not Chaotic Rush",
              description:
                "The 7-Phase Development Model ensures that transformation happens in a controlled, strategic sequence — from foundational land mapping through to investor adoption and the continuous development flywheel. Every phase builds on the one before it.",
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className="reveal-on-scroll"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex gap-6">
                <div className="w-px bg-gradient-to-b from-primary to-transparent shrink-0"></div>

                <div className="pb-2">
                  <h3 className="font-serif text-xl text-gray-900 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Moving Forward CTA */}
      <section className="bg-primary-dark">
        <div className="container mx-auto px-6 py-20 max-w-4xl text-center">
          <div className="reveal-on-scroll">
            <h2 className="font-serif text-4xl text-white mb-4">
              Moving Forward
            </h2>

            <p className="text-white/70 max-w-2xl mx-auto leading-relaxed mb-4">
              Under the ownership and institutional leadership of ELI7
              Foundation, and strengthened through strategic collaborations
              with organisations such as MX2 Extension ENT., BDI is committed
              to helping Bauchi State exceed expectations, become globally
              competitive, and emerge as one of Africa&apos;s leading centres
              of opportunity, investment, innovation, and sustainable
              development.
            </p>

            <p className="text-white/50 text-sm leading-relaxed mb-10">
              We are not waiting for the future. We are building it — one
              phase, one platform, one partnership at a time.
            </p>

            <Link
              href="/about-bdi"
              className="inline-block border border-accent text-accent px-10 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-accent hover:text-primary-dark transition-all"
            >
              Learn More About BDI
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
