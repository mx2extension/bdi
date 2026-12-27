import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our History",
  description:
    "Discover the origins and institutional journey of the Bauchi State Development Initiative, led by ELI7 Foundation and supported through strategic collaboration with MX2 Extension ENT.",
};

const history = [

  {
    title: "The Foundation of Innovation",

    paragraphs: [
      "The wider journey began with MX2 Extension ENT., an organisation established around the belief that technology, entrepreneurship and well-structured systems can address practical problems and create lasting value.",

      "Its work focused on developing digital solutions capable of connecting people, businesses and opportunities, particularly in communities where access to such resources remains limited.",
    ],
  },

  {
    title: "Connecting People to Opportunities",

    paragraphs: [
      "FindOneCampus emerged within this wider technology ecosystem as a digital platform designed to connect individuals, service providers, businesses and customers.",

      "The platform reflects a recognition that talent and enterprise can contribute more meaningfully to economic development when individuals have access to markets, relevant information and practical opportunities.",
    ],
  },

  {
    title: "The Emergence of ELI7 Foundation",

    paragraphs: [
      "The establishment of Extend Love Initiative Humanitarian Foundation (ELI7 Foundation) reflected a commitment to addressing development from a human perspective.",

      "The Foundation's humanitarian mission centres on human dignity, women and girls' empowerment, disability inclusion, education and sustainable community development.",

      "Its community-focused work established the understanding that technological and economic progress must be accompanied by meaningful improvements in people's lives.",
    ],
  },

  {
    title: "Establishing the Bauchi State Development Initiative",

    paragraphs: [
      "A growing understanding of Bauchi State's resources, economic potential and development needs led to the establishment of the Bauchi State Development Initiative under the institutional leadership of ELI7 Foundation.",

      "BDI was conceived as a long-term initiative capable of bringing together humanitarian development, economic strategy, investment facilitation, research and institutional collaboration.",

      "To complement the Foundation's development direction, MX2 Extension ENT. contributes strategic, entrepreneurial and technological capabilities that support the implementation of selected initiatives.",
    ],
  },

  {
    title: "Developing a Strategic Framework",

    paragraphs: [
      "BDI subsequently developed its proposed seven-phase development model, designed to provide a structured approach to regional development.",

      "The framework covers land mapping and digital structuring, institutional alignment, public engagement, sector activation, infrastructure development, investor participation and continuous development.",

      "This approach reflects the initiative's belief that sustainable transformation requires careful research, responsible planning and cooperation rather than isolated or short-term interventions.",
    ],
  },

  {
    title: "An Integrated Development Approach",

    paragraphs: [
      "BDI's development direction has expanded to include investment research, employment opportunities, entrepreneurship, digital participation, humanitarian support and collaboration with public and private institutions.",

      "The relationship between ELI7 Foundation, MX2 Extension ENT. and FindOneCampus brings complementary capabilities together in support of human development and economic participation.",

      "Particular emphasis is placed on expanding opportunities for women, girls, persons with disabilities and individuals from underserved communities.",
    ],
  },

];

export default function HistoryPage() {
  return (
    <main className="overflow-x-hidden bg-[#f7f5ef] text-gray-700">

      {/* Introduction */}

      <section className="mx-auto max-w-7xl px-6 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-12">

        <h1 className="font-serif text-4xl leading-tight text-primary-dark sm:text-5xl lg:text-6xl">
          Our History
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          <h2 className="font-serif text-2xl leading-relaxed text-primary-dark sm:text-3xl">

            From humanitarian action and digital innovation
            to a long-term development vision for Bauchi State.

          </h2>

          <div className="space-y-5 text-[15px] leading-[1.9] text-gray-600 sm:text-base">

            <p>

              The history of the Bauchi State Development
              Initiative reflects the convergence of humanitarian
              development, entrepreneurship, technology and
              a shared commitment to sustainable progress.

            </p>

            <p>

              Led by ELI7 Foundation and strengthened through
              strategic collaboration with MX2 Extension ENT.,
              BDI seeks to create lasting systems that connect
              human potential with economic opportunity.

            </p>

            <p>

              Its development journey is guided by the belief
              that meaningful regional transformation requires
              innovation, inclusive participation, institutional
              cooperation and a long-term perspective.

            </p>

          </div>

        </div>

      </section>

      {/* Institutional History */}

      <section className="border-t border-gray-300/60">

        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">

          <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

            <div className="lg:sticky lg:top-32">

              <h2 className="max-w-sm font-serif text-3xl leading-tight text-primary-dark sm:text-4xl">
                The Development Journey
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-relaxed text-gray-600">

                The evolution of complementary initiatives,
                partnerships and development objectives
                that shaped BDI.

              </p>

            </div>

            {/* Editorial Chapters */}

            <div className="divide-y divide-gray-300/60">

              {history.map((item) => (

                <section
                  key={item.title}
                  className="py-8 first:pt-0 last:pb-0"
                >

                  <h3 className="font-serif text-2xl leading-tight text-primary-dark sm:text-3xl">
                    {item.title}
                  </h3>

                  <div className="mt-5 space-y-4 text-[15px] leading-[1.9] text-gray-600">

                    {item.paragraphs.map((paragraph) => (

                      <p key={paragraph}>
                        {paragraph}
                      </p>

                    ))}

                  </div>

                </section>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* Organisational Foundation */}

      <section className="bg-[#eaf0e8]">

        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">

          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

            <div>

              <h2 className="font-serif text-3xl leading-tight text-primary-dark sm:text-4xl">
                The Institutions Behind BDI
              </h2>

              <p className="mt-5 text-[15px] leading-[1.85] text-gray-600">

                BDI's institutional direction and supporting
                capabilities are rooted in complementary
                organisational responsibilities.

              </p>

            </div>

            <div className="space-y-8">

              <div>

                <h3 className="font-serif text-2xl text-primary-dark">
                  ELI7 Foundation
                </h3>

                <p className="mt-3 text-[15px] leading-[1.9] text-gray-600">

                  ELI7 Foundation provides the institutional
                  leadership and humanitarian development direction
                  of BDI. Its commitment to inclusion, community
                  development and sustainable human progress
                  remains central to the initiative's purpose.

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

              <div>

                <h3 className="font-serif text-2xl text-primary-dark">
                  MX2 Extension ENT.
                </h3>

                <p className="mt-3 text-[15px] leading-[1.9] text-gray-600">

                  MX2 Extension ENT. operates as a strategic
                  technology and implementation partner,
                  contributing entrepreneurial experience,
                  digital solutions and systems development
                  to support selected BDI initiatives.

                </p>

              </div>

              <div>

                <h3 className="font-serif text-2xl text-primary-dark">
                  FindOneCampus
                </h3>

                <p className="mt-3 text-[15px] leading-[1.9] text-gray-600">

                  FindOneCampus contributes to the wider
                  development ecosystem through technology,
                  market access, enterprise participation
                  and opportunities for individuals to
                  generate income.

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

        </div>

      </section>

      {/* Present and Future */}

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          <h2 className="font-serif text-3xl leading-tight text-primary-dark sm:text-4xl">
            Moving Forward
          </h2>

          <div className="space-y-5 text-[15px] leading-[1.9] text-gray-600 sm:text-base">

            <p>

              BDI continues to pursue its long-term development
              objectives through research, partnerships,
              technology, investment awareness, employment
              opportunities and humanitarian initiatives.

            </p>

            <p>

              Our commitment extends beyond individual projects.
              We seek to contribute to a development ecosystem
              that can serve communities, businesses and
              future generations.

            </p>

            <p>

              Through thoughtful planning and consistent
              collaboration, our ambition is to help Bauchi
              State become more productive, globally competitive
              and socially inclusive.

            </p>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-3">

              <Link
                href="/about/bdi"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                About BDI
                <ArrowRight className="h-4 w-4" />
              </Link>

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
                Our Projects
                <ArrowRight className="h-4 w-4" />
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* Partnership */}

      <section className="bg-primary-dark text-white">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-10 sm:px-8 sm:py-12 lg:flex-row lg:items-center">

          <div>

            <h2 className="font-serif text-3xl sm:text-4xl">
              Be Part of Our Development Journey
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75">

              We welcome strategic collaborations that support
              meaningful, inclusive and sustainable development.

            </p>

          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-3 self-start bg-accent px-7 py-4 text-sm font-semibold text-primary-dark transition-colors hover:bg-accent-light lg:self-auto"
          >
            Partner With BDI
            <ArrowUpRight className="h-4 w-4" />
          </Link>

        </div>

      </section>

    </main>
  );
}