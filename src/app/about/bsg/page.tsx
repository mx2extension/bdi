import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Bauchi State",
  description:
    "Explore Bauchi State's history, geography, population, administrative structure, cultural heritage and economic development potential.",
};

const lgas = [
  "Alkaleri",
  "Bauchi",
  "Bogoro",
  "Dambam",
  "Darazo",
  "Dass",
  "Gamawa",
  "Ganjuwa",
  "Giade",
  "Itas/Gadau",
  "Jama'are",
  "Katagum",
  "Kirfi",
  "Misau",
  "Ningi",
  "Shira",
  "Tafawa Balewa",
  "Toro",
  "Warji",
  "Zaki",
];

const statistics = [
  {
    value: "1976",
    label: "Year Established",
  },
  {
    value: "20",
    label: "Local Government Areas",
  },
  {
    value: "49,259 km²",
    label: "Approximate Land Area",
  },
  {
    value: "7.6 Million",
    label: "State Planning Estimate",
  },
];

const ethnicGroups = [
  "Hausa",
  "Fulani",
  "Gerawa",
  "Sayawa",
  "Jarawa",
  "Bulewa",
  "Kare-Kare",
  "Kanuri",
  "Warjawa",
  "Zulawa",
  "Badawa",
];

const waterBodies = [
  "Gongola River",
  "Jama'are River",
  "Gubi Dam",
  "Tilden Fulani Dam",
  "Maladumba Lake",
];

const historicEmirates = [
  "Bauchi",
  "Katagum",
  "Misau",
  "Jama'are",
  "Ningi",
  "Dass",
];

const history = [
  {
    year: "Before 1967",
    title: "Northern Region",
    description:
      "Bauchi formed part of the administrative territories of Northern Nigeria during the colonial period and the early years of independence.",
  },
  {
    year: "1967",
    title: "North-Eastern State",
    description:
      "Bauchi, alongside the former Borno and Adamawa provinces, became part of the North-Eastern State following the creation of states in Nigeria.",
  },
  {
    year: "1976",
    title: "Creation of Bauchi State",
    description:
      "Bauchi State was established on 3 February 1976, emerging as a distinct state within the Federal Republic of Nigeria.",
  },
  {
    year: "1996",
    title: "Creation of Gombe State",
    description:
      "Gombe State was carved out of the former Bauchi State, establishing the present territorial arrangement of the two states.",
  },
  {
    year: "2025",
    title: "Expansion of Traditional Institutions",
    description:
      "Legislation was signed creating thirteen additional emirates and the Zaar Chiefdom, marking an important development in the state's traditional administrative structure.",
  },
];

export default function AboutBSG() {
  return (
    <main className="overflow-x-hidden bg-[#f7f5ef] text-gray-700">

      {/* Page Introduction */}

      <section className="mx-auto max-w-7xl px-6 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">

        <h1 className="mb-8 font-serif text-4xl leading-tight text-primary-dark sm:text-5xl lg:text-6xl">
          About Bauchi State
        </h1>

        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

          <div>

            <h2 className="font-serif text-2xl leading-tight text-primary-dark sm:text-3xl">
              A Region of Heritage, Resources and Opportunity
            </h2>

            <div className="mt-5 space-y-5 text-[15px] leading-[1.9] text-gray-600 sm:text-base">

              <p>
                Located in northeastern Nigeria, Bauchi State
                is known for its diverse cultural heritage,
                natural resources, agricultural potential
                and economic opportunities.
              </p>

              <p>
                Established in 1976 from the former North-Eastern
                State, Bauchi has developed into an important
                regional centre for agriculture, commerce,
                education, tourism and public administration.
              </p>

              <p>
                Its geographical location, natural environment,
                growing population and cultural diversity provide
                a foundation for continued economic and social
                development.
              </p>

              <p>
                The state capital is Bauchi, which serves as
                an important administrative and commercial
                centre within the region.
              </p>

            </div>

          </div>

          {/* Existing Bauchi Image */}

          <div className="relative aspect-[5/4] overflow-hidden bg-[#e5e9df]">

            <Image
              src="https://res.cloudinary.com/drnrbfltr/image/upload/v1783840470/images_xowxrp.jpg"
              alt="Bauchi State, Nigeria"
              fill
              priority
              unoptimized
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />

          </div>

        </div>

      </section>

      {/* State Profile Statistics */}

      <section className="bg-primary-dark text-white">

        <div className="mx-auto max-w-7xl px-6 py-9 sm:px-8 sm:py-12">

          <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">

            {statistics.map((item) => (

              <div key={item.label}>

                <p className="font-serif text-2xl leading-tight sm:text-3xl lg:text-4xl">
                  {item.value}
                </p>

                <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-sm">
                  {item.label}
                </p>

              </div>

            ))}

          </div>

          <p className="mt-7 text-xs leading-relaxed text-white/60">
            Land area and population estimate are drawn from
            the Bauchi State Monitoring and Evaluation Framework.
            The population figure is a planning estimate,
            not a new census result.
          </p>

        </div>

      </section>

      {/* Geography and Climate */}

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">

        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

          <h2 className="font-serif text-3xl leading-tight text-primary-dark sm:text-4xl">
            Geography and Climate
          </h2>

          <div className="space-y-5 text-[15px] leading-[1.9] text-gray-600">

            <p>
              Bauchi State shares boundaries with Kano,
              Jigawa, Yobe, Gombe, Taraba, Plateau and
              Kaduna States. Its location connects it with
              several important regional markets.
            </p>

            <p>
              The state extends across two principal ecological
              zones: the Sudan savannah, primarily in the
              southern areas, and the Sahel savannah
              towards the north.
            </p>

            <p>
              The southern landscape includes mountainous
              terrain associated with the Jos Plateau,
              while northern areas are generally characterised
              by drier conditions and more open vegetation.
            </p>

            <h3 className="pt-2 font-serif text-xl text-primary-dark">
              Rainfall and Agricultural Conditions
            </h3>

            <p>
              Rainfall generally decreases from the southern
              parts of the state towards the north. The
              state's geographical and climatic diversity
              supports different agricultural activities,
              including crop production and livestock farming.
            </p>

            <div className="grid grid-cols-2 gap-6 py-3">

              <div>

                <p className="font-serif text-3xl text-primary-dark">
                  1,300 mm
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Approximate southern annual rainfall
                </p>

              </div>

              <div>

                <p className="font-serif text-3xl text-primary-dark">
                  700 mm
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Approximate northern annual rainfall
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* People and Culture */}

      <section className="bg-[#eaf0e8]">

        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

          <h2 className="font-serif text-3xl leading-tight text-primary-dark sm:text-4xl">
            People and Cultural Heritage
          </h2>

          <div className="space-y-5 text-[15px] leading-[1.9] text-gray-600">

            <p>
              Bauchi State is home to numerous ethnic communities
              with distinct languages, traditions, festivals,
              historical backgrounds and forms of cultural expression.
            </p>

            <p>
              The state's cultural diversity contributes to
              its social identity, craftsmanship, traditional
              institutions and economic activities.
            </p>

            <h3 className="font-semibold text-primary-dark">
              Among its ethnic communities are:
            </h3>

            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">

              {ethnicGroups.map((group) => (

                <li key={group}>
                  {group}
                </li>

              ))}

            </ul>

            <p>
              These communities represent part of the state's
              wider cultural diversity, which continues to
              shape its identity and social development.
            </p>

          </div>

        </div>

      </section>

      {/* Governance */}

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">

        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

          <h2 className="font-serif text-3xl leading-tight text-primary-dark sm:text-4xl">
            Governance and Administration
          </h2>

          <div>

            <p className="text-[15px] leading-[1.9] text-gray-600">

              Bauchi State operates within the federal
              administrative structure of Nigeria, with
              state government institutions, legislative
              representation and local government administration.

            </p>

            <dl className="mt-7 divide-y divide-gray-300/60">

              {[
                ["Senatorial Districts", "3"],
                ["Federal House of Representatives Seats", "12"],
                ["State House of Assembly Seats", "31"],
                ["Local Government Areas", "20"],
              ].map(([label, value]) => (

                <div
                  key={label}
                  className="flex items-center justify-between gap-6 py-4"
                >

                  <dt className="text-sm leading-relaxed text-gray-600">
                    {label}
                  </dt>

                  <dd className="shrink-0 font-serif text-2xl text-primary-dark">
                    {value}
                  </dd>

                </div>

              ))}

            </dl>

          </div>

        </div>

        {/* Local Government Areas */}

        <div className="mt-10 border-t border-gray-300/60 pt-8">

          <h3 className="font-serif text-2xl text-primary-dark sm:text-3xl">
            Local Government Areas
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            The twenty local government areas of Bauchi State.
          </p>

          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 text-sm text-gray-700 sm:grid-cols-3 lg:grid-cols-4">

            {lgas.map((lga) => (

              <li
                key={lga}
                className="flex items-start gap-3"
              >

                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                />

                {lga}

              </li>

            ))}

          </ul>

        </div>

        {/* Traditional Institutions */}

        <div className="mt-10 border-t border-gray-300/60 pt-8">

          <h3 className="font-serif text-2xl text-primary-dark sm:text-3xl">
            Traditional Institutions
          </h3>

          <div className="mt-5 max-w-4xl space-y-4 text-[15px] leading-[1.9] text-gray-600">

            <p>
              Traditional institutions play an important role
              in cultural preservation, community engagement
              and local leadership.
            </p>

            <p>
              The state's longstanding emirates include{" "}
              {historicEmirates.join(", ")}.
            </p>

            <p>
              In October 2025, legislation was signed to create
              thirteen additional emirates and the Zaar Chiefdom,
              expanding the traditional administrative framework.
            </p>

            <a
              href="https://www.channelstv.com/2025/10/21/gov-mohammed-creates-13-additional-emirates-one-chiefdom/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Read about the 2025 development
              <ArrowUpRight className="h-4 w-4" />
            </a>

          </div>

        </div>

      </section>

      {/* Natural Resources and Economy */}

      <section className="bg-[#eaf0e8]">

        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">

          <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

            <h2 className="font-serif text-3xl leading-tight text-primary-dark sm:text-4xl">
              Natural Resources and Economic Potential
            </h2>

            <div className="space-y-5 text-[15px] leading-[1.9] text-gray-600">

              <p>
                Agriculture remains an important component
                of Bauchi State's economy, supported by
                agricultural land, water resources and
                a range of climatic conditions.
              </p>

              <p>
                The state also offers opportunities for
                the development of solid minerals, tourism,
                manufacturing, renewable energy, commerce
                and infrastructure.
              </p>

              <h3 className="font-serif text-xl text-primary-dark">
                Rivers and Water Resources
              </h3>

              <ul className="list-disc space-y-2 pl-5">

                {waterBodies.map((body) => (
                  <li key={body}>
                    {body}
                  </li>
                ))}

              </ul>

              <p>
                These resources contribute to agricultural
                production, irrigation, water supply and
                economic activity across the state.
              </p>

              <Link
                href="/investments"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Explore Investment Sectors
                <ArrowRight className="h-4 w-4" />
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* State History */}

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">

        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

          <h2 className="font-serif text-3xl leading-tight text-primary-dark sm:text-4xl">
            Historical Development
          </h2>

          <div className="divide-y divide-gray-300/60">

            {history.map((event) => (

              <div
                key={event.year}
                className="grid grid-cols-[85px_minmax(0,1fr)] gap-4 py-6 first:pt-0 sm:grid-cols-[115px_minmax(0,1fr)]"
              >

                <p className="text-sm font-semibold text-primary">
                  {event.year}
                </p>

                <div>

                  <h3 className="font-serif text-xl text-primary-dark">
                    {event.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.85] text-gray-600">
                    {event.description}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Sources */}

      <section className="border-t border-gray-300/60">

        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-8">

          <h2 className="font-semibold text-primary-dark">
            Further Information
          </h2>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-600">
            This profile is provided for general informational
            purposes. For official information, administrative
            updates and current statistical publications,
            visit the relevant government authorities.
          </p>

          <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:gap-6">

            <a
              href="https://www.bauchistate.gov.ng"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Bauchi State Government
              <ArrowUpRight className="h-4 w-4" />
            </a>

<a
  href="https://home.bauchistate.gov.ng/about-us/"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
>
  Official Bauchi State Profile
  <ArrowUpRight className="h-4 w-4" />
</a>

          </div>

        </div>

      </section>

    </main>
  );
}