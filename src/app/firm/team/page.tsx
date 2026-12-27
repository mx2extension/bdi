import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Leadership Team",
  description:
    "Meet the leadership and professionals contributing to the Bauchi State Development Initiative's economic, technological and humanitarian development objectives.",
};

const team = [
  {
    name: "Mary Ngozichukwu Okorie",
    role: "Team ELI7 FOUNDATION",
    bio:
      "Oversees internal operations, stakeholder engagement and the coordination and implementation of BDI's development activities.",
    image:
      "https://res.cloudinary.com/drnrbfltr/image/upload/v1783866068/c96ec03f-dc64-4451-a9de-55f781ed3f23.png",
    linkedin:
      "https://www.linkedin.com/in/okorie-mary-ngozi/",
  },
  {
    name: "Hyicenth Munachi Nwauzor",
    role: "President, MX2 Extension ENT.",
    bio:
      "Oversees strategic investment identification, due diligence and the facilitation of opportunities across agriculture, solid minerals, infrastructure and other development sectors.",
    image:
      "https://res.cloudinary.com/drnrbfltr/image/upload/v1798041128/893c9a92-f101-4649-bd6f-f37f0500c58c.png",
    linkedin:
      "https://www.linkedin.com/in/hyicenth-casa/",
  },
  {
    name: "Chinemerem Nwankpa (King)",
    role: "Product Manager, FindOneCampus",
    bio:
      "Contributes to the strategic direction and execution of BDI, technology and product development, institutional collaboration and the coordination of investment-related initiatives.",
    image:
      "https://res.cloudinary.com/drnrbfltr/image/upload/v1784635990/83a2bae1-5748-4734-99b7-a4462440607f.png",
    linkedin:
      "https://www.linkedin.com/in/chinemerem-king-67a982248/",
  },
  {
    name: "Amarachi Sunday",
    role: "Executive Director, ELI7 FOUNDATION",
    bio:
      "Contributes to programme direction, data-driven insights, development strategy and the alignment of initiatives with inclusive and sustainable development objectives.",
    image:
      "https://res.cloudinary.com/drnrbfltr/image/upload/v1787737369/d2ab0c13-fa51-4d64-b2a3-765caa32c239.png",
    linkedin:
      "https://www.linkedin.com/in/amarachi-sunday-8b30891a6/",
  },
];

export default function TeamPage() {
  return (
    <main className="overflow-x-hidden bg-[#f7f5ef] text-gray-700">

      {/* Introduction */}

      <section className="mx-auto max-w-7xl px-6 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-12">

        <h1 className="font-serif text-4xl leading-tight text-primary-dark sm:text-5xl lg:text-6xl">
          Leadership Team
        </h1>

        <p className="mt-6 max-w-3xl text-[15px] leading-[1.9] text-gray-600 sm:text-lg">

          Our team brings together complementary capabilities
          in strategic development, operations, entrepreneurship,
          technology and humanitarian programmes to advance
          BDI's long-term vision for Bauchi State.

        </p>

      </section>

      {/* Leadership Directory */}

      <section className="mx-auto max-w-7xl px-6 pb-12 sm:px-8 sm:pb-20">

        <div className="grid gap-y-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 xl:grid-cols-4 xl:gap-8">

          {team.map((member) => (

            <article
              key={member.name}
              className="grid grid-cols-[105px_minmax(0,1fr)] items-start gap-4 border-b border-gray-300/60 pb-7 sm:block sm:border-0 sm:pb-0"
            >

              {/* Original Portrait */}

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#e5e9df]">

                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  unoptimized
                  sizes="(max-width: 639px) 105px, (max-width: 1279px) 50vw, 25vw"
                  className="object-cover object-top"
                />

              </div>

              {/* Member Information */}

              <div className="min-w-0 sm:pt-5">

                <h2 className="font-serif text-lg leading-tight text-primary-dark sm:text-2xl">

                  {member.name}

                </h2>

                <p className="mt-2 text-xs font-medium leading-relaxed text-primary sm:text-sm">

                  {member.role}

                </p>

                <p className="mt-3 text-xs leading-[1.85] text-gray-600 sm:mt-4 sm:text-sm">

                  {member.bio}

                </p>

                {/* LinkedIn */}

                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${member.name} on LinkedIn`}
                  className="mt-4 inline-flex items-center gap-2 text-primary transition-colors hover:text-primary-dark hover:underline"
                >

                  <FaLinkedin className="h-4 w-4 shrink-0" />

                  <span className="text-xs font-medium">
                    LinkedIn
                  </span>

                </a>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* Institutional Leadership */}

      <section className="bg-[#eaf0e8]">

        <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 sm:py-14">

          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

            <h2 className="font-serif text-3xl leading-tight text-primary-dark sm:text-4xl">
              A Shared Commitment to Development
            </h2>

            <div className="space-y-4 text-[15px] leading-[1.9] text-gray-600">

              <p>

                BDI operates under the institutional leadership
                of ELI7 Foundation, with strategic support
                from MX2 Extension ENT. and collaboration
                across its wider development ecosystem.

              </p>

              <p>

                Our leadership approach is built around
                responsible decision-making, collaboration,
                transparency, inclusive participation and
                long-term development.

              </p>

              <Link
                href="/about/bdi"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Learn More About BDI
                <ArrowRight className="h-4 w-4" />
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* Careers */}

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

          <div>

            <h2 className="font-serif text-3xl text-primary-dark">
              Work With Us
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600">

              We welcome individuals who share our commitment
              to economic development, innovation, humanitarian
              action and meaningful community impact.

            </p>

          </div>

          <Link
            href="/careers"
            className="inline-flex shrink-0 items-center justify-center gap-3 self-start bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark lg:self-auto"
          >
            Explore Open Positions
            <ArrowRight className="h-4 w-4" />
          </Link>

        </div>

      </section>

    </main>
  );
}