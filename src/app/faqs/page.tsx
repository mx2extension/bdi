import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to frequently asked questions about BDI, investment opportunities, employment, advertising, humanitarian development and institutional partnerships.",
};

type FAQ = {
  question: string;
  answer: string;
  link?: {
    label: string;
    href: string;
    external?: boolean;
  };
};

type FAQCategory = {
  id: string;
  title: string;
  questions: FAQ[];
};

const categories: FAQCategory[] = [

  // ABOUT BDI

  {
    id: "about",
    title: "About BDI",
    questions: [
      {
        question:
          "What is the Bauchi State Development Initiative?",
        answer:
          "The Bauchi State Development Initiative (BDI) is a long-term development initiative focused on unlocking the economic, social, technological and human potential of Bauchi State through research, investment facilitation, entrepreneurship, employment and strategic partnerships.",
        link: {
          label: "Learn about BDI",
          href: "/about/bdi",
        },
      },
      {
        question: "Is BDI a government agency?",
        answer:
          "No. BDI is an independent development initiative that seeks to work collaboratively with public institutions, private organisations and development partners to advance sustainable economic and social development.",
      },
      {
        question: "Does BDI operate only in Bauchi State?",
        answer:
          "Bauchi State is our primary development focus. However, our digital platforms, employment opportunities, institutional partnerships and investment engagements extend beyond Bauchi to other parts of Nigeria and the international community.",
      },
      {
        question: "What is the 7-Phase Development Model?",
        answer:
          "The 7-Phase Development Model is BDI's strategic framework for long-term development, covering areas such as foundational research, land mapping, institutional alignment, infrastructure development and investment participation.",
      },
      {
        question: "How does BDI support local entrepreneurs?",
        answer:
          "BDI seeks to support entrepreneurship by promoting market access, digital participation, investment awareness, business development and access to economic opportunities through its initiatives and partnerships.",
      },
    ],
  },

  // INVESTMENT AND RESEARCH

  {
    id: "investment",
    title: "Investment and Research",
    questions: [
      {
        question: "How can I explore investment opportunities?",
        answer:
          "Visitors can explore our investment sectors and Investment Map to learn about identified opportunities, regional economic potential and proposed development frameworks.",
        link: {
          label: "Explore investment sectors",
          href: "/investments",
        },
      },
      {
        question: "What investment sectors does BDI focus on?",
        answer:
          "BDI focuses on sectors including agriculture, solid minerals, tourism, energy, infrastructure, technology, healthcare and other areas with potential for sustainable economic development.",
        link: {
          label: "View investment sectors",
          href: "/investments",
        },
      },
      {
        question: "What is the BDI Investment Map?",
        answer:
          "The Investment Map is a collection of identified investment opportunities, research publications and proposed development frameworks. It provides information about potential projects and areas of economic interest.",
        link: {
          label: "Visit the Investment Map",
          href: "/investment-map",
        },
      },
      {
        question:
          "Can I download investment proposals and research documents?",
        answer:
          "Investment opportunities and research publications are available for reading directly on our website. Visitors interested in supporting documents, detailed proposals or further discussions may contact BDI directly.",
        link: {
          label: "Contact our investment team",
          href: "/contact",
        },
      },
      {
        question:
          "Does BDI guarantee investment returns or government approval?",
        answer:
          "No. Our investment information is intended for general research and development purposes. Publication of an opportunity does not guarantee financial returns, government approval, funding availability or commercial viability.",
      },
      {
        question:
          "Can I propose a new investment or development project to BDI?",
        answer:
          "Yes. We welcome discussions with individuals, businesses, researchers and institutions interested in proposing investment concepts, development projects or strategic collaborations.",
        link: {
          label: "Discuss your proposal",
          href: "/contact",
        },
      },
    ],
  },

  // CAREERS AND EMPLOYMENT

  {
    id: "careers",
    title: "Careers and Employment",
    questions: [
      {
        question: "Are all advertised jobs offered by BDI?",
        answer:
          "No. Our careers platform features employment opportunities from BDI as well as external businesses, institutions and organisations across Bauchi State, Nigeria and beyond.",
        link: {
          label: "Browse opportunities",
          href: "/careers",
        },
      },
      {
        question: "How do I apply for a job?",
        answer:
          "Open the opportunity you are interested in and follow the application instructions provided by the employer. Depending on the vacancy, applications may be submitted through email, telephone, an external website or another designated channel.",
        link: {
          label: "Find employment opportunities",
          href: "/careers",
        },
      },
      {
        question: "Can my organisation advertise a job vacancy?",
        answer:
          "Yes. Businesses, institutions and organisations can submit job opportunities directly through the BDI careers platform. Submitted vacancies are reviewed before publication.",
        link: {
          label: "Post a vacancy",
          href: "/careers/post-job",
        },
      },
      {
        question: "Do employers need to create an account?",
        answer:
          "No. Employers can submit employment opportunities without creating a user account. A vacancy reference and management access code are provided to manage the submitted opportunity.",
      },
      {
        question: "Will my vacancy appear immediately?",
        answer:
          "No. External employment opportunities must first undergo administrative review. Once approved and published, the opportunity becomes visible on the careers page.",
      },
      {
        question: "Can I edit a vacancy after publication?",
        answer:
          "Yes. Use your vacancy reference and management access code to access your submitted opportunity. Updates that require further review must be approved before the revised information becomes publicly available.",
        link: {
          label: "Manage your vacancy",
          href: "/careers/manage-job",
        },
      },
      {
        question:
          "How can I remove a vacancy after finding suitable candidates?",
        answer:
          "Visit the Manage Vacancy page and enter your vacancy reference and management access code. You can close the opportunity when recruitment is completed so applicants no longer see it as an active vacancy.",
        link: {
          label: "Close or manage a vacancy",
          href: "/careers/manage-job",
        },
      },
      {
        question:
          "What happens if I lose my vacancy management code?",
        answer:
          "Contact BDI through our official communication channels for assistance. We may request information to verify that you are authorised to manage the vacancy. Employers should retain their downloaded credentials in a secure location.",
        link: {
          label: "Contact support",
          href: "/contact",
        },
      },
      {
        question: "Can I request a faster review of my vacancy?",
        answer:
          "Yes. After submitting your vacancy or update, you may contact BDI and provide the vacancy reference to request assistance with its review. This does not guarantee immediate approval.",
        link: {
          label: "Contact BDI",
          href: "/contact",
        },
      },
      {
        question:
          "Does BDI offer employment opportunities for persons with disabilities?",
        answer:
          "BDI encourages inclusive employment through its careers platform. Employers can identify opportunities that welcome persons with disabilities and describe available accessibility arrangements or workplace accommodations.",
        link: {
          label: "Explore employment opportunities",
          href: "/careers",
        },
      },
      {
        question:
          "What does the disability inclusion badge mean?",
        answer:
          "The inclusion badge indicates that an employer has identified an opportunity as inclusive of persons with disabilities. Applicants should read the vacancy details and communicate with the employer regarding their individual accessibility requirements.",
      },
      {
        question:
          "Is the disability inclusion option mandatory for employers?",
        answer:
          "The inclusion designation is an optional feature for identifying relevant vacancies and available support. Employers should complete it where applicable. This does not remove their responsibilities under applicable employment and non-discrimination requirements.",
      },
    ],
  },

  // ADVERTISING AND SPONSORSHIP

  {
    id: "advertising",
    title: "Advertising and Sponsorship",
    questions: [
      {
        question: "Can I advertise my business on the BDI website?",
        answer:
          "Yes. BDI provides advertising and promotional opportunities for businesses, institutions, organisations and initiatives seeking visibility among its website audience.",
      },
      {
        question: "Where can advertisements appear?",
        answer:
          "Advertisements may be displayed in designated placements across the homepage, news pages, individual news articles, careers platform and investment-related pages, depending on the selected campaign arrangement.",
      },
      {
        question: "How much does advertising on BDI cost?",
        answer:
          "Advertising fees depend on the requested placement, advertisement format, campaign duration and agreed commercial arrangements. Advertisers can submit an enquiry to discuss their requirements with BDI.",
        link: {
          label: "Make an advertising enquiry",
          href: "/contact",
        },
      },
      {
        question:
          "Will my advertisement occupy the selected placement exclusively?",
        answer:
          "Not necessarily. Multiple approved advertisements may share the same placement and rotate automatically. Exclusive advertising arrangements must be specifically agreed with BDI.",
      },
      {
        question: "Will my advertisement appear immediately?",
        answer:
          "No. Advertising enquiries and campaign materials are reviewed by BDI. Advertisements are displayed after the necessary arrangements have been agreed and the campaign has been activated.",
      },
      {
        question: "How long will my advertisement remain visible?",
        answer:
          "Your advertisement will be eligible to display during its agreed campaign schedule. Campaigns with a specified expiry date stop being eligible for display when that date is reached, unless extended.",
      },
      {
        question: "Can visitors click my advertisement?",
        answer:
          "Yes. Advertisements can direct visitors to an approved destination such as your business website, service page, campaign landing page or another relevant online destination.",
      },
      {
        question: "Can I extend or update an existing campaign?",
        answer:
          "Yes. Contact BDI to discuss updates to advertisement materials, campaign schedules, placement preferences or campaign extensions. Changes are subject to administrative review and any relevant commercial arrangements.",
      },
      {
        question:
          "Does BDI guarantee sales or customers from advertising?",
        answer:
          "No. Advertising provides commercial visibility and access to a website audience. The results depend on several factors, including the advertisement, audience interest and the advertiser's products or services.",
      },
    ],
  },

  // HUMANITARIAN DEVELOPMENT

  {
    id: "humanitarian",
    title: "Humanitarian Development and Partnerships",
    questions: [
      {
        question: "What is BDI's approach to humanitarian development?",
        answer:
          "BDI recognises humanitarian development as an essential component of sustainable economic transformation. Our approach connects human dignity, education, inclusion, skills development and economic participation.",
      },
      {
        question: "What is ELI7 Foundation?",
        answer:
          "ELI7 Foundation, also known as Extend Love Initiative Humanitarian Foundation, is a humanitarian organisation advancing human dignity, women and girls' empowerment, disability inclusion, education and sustainable community development.",
        link: {
          label: "Visit ELI7 Foundation",
          href: "https://www.eli7foundation.org",
          external: true,
        },
      },
      {
        question:
          "How does ELI7 Foundation collaborate with BDI?",
        answer:
          "The collaboration connects humanitarian development with economic empowerment, working towards greater access to education, skills, entrepreneurship and meaningful opportunities for women, girls, persons with disabilities and underserved communities.",
      },
      {
        question: "What is FindOneCampus?",
        answer:
          "FindOneCampus is a digital platform that connects service providers with customers and creates opportunities for individuals and businesses to participate in the digital economy.",
        link: {
          label: "Visit FindOneCampus",
          href: "https://www.findoncampus.com",
          external: true,
        },
      },
      {
        question:
          "How do BDI, ELI7 Foundation and FindOneCampus work together?",
        answer:
          "The collaboration brings together humanitarian development, economic strategy and technology to expand access to skills, employment, entrepreneurship and income-generating opportunities. The broader objective is to build an inclusive economy in which more people can participate.",
      },
      {
        question:
          "Can international organisations partner with BDI?",
        answer:
          "Yes. BDI welcomes engagements with local and international businesses, humanitarian organisations, development institutions, research organisations and other strategic partners whose objectives align with sustainable development.",
        link: {
          label: "Explore partnership opportunities",
          href: "/contact",
        },
      },
      {
        question:
          "Can my organisation support BDI's development initiatives?",
        answer:
          "Yes. Organisations may explore technical collaboration, corporate social responsibility initiatives, institutional partnerships, research support and other forms of participation in relevant development activities.",
        link: {
          label: "Discuss a partnership",
          href: "/contact",
        },
      },
    ],
  },

  // WEBSITE SUPPORT

  {
    id: "support",
    title: "Website and General Support",
    questions: [
      {
        question: "Do I need an account to use the BDI website?",
        answer:
          "No. Visitors can browse investment information, employment opportunities, news, publications and development initiatives without creating an account.",
      },
      {
        question: "How can I receive updates from BDI?",
        answer:
          "Subscribe to our newsletter through the website footer or follow BDI's official social media channels for available news, opportunities and development updates.",
        link: {
          label: "Visit the Media Centre",
          href: "/media/news",
        },
      },
      {
        question: "How does BDI handle my personal information?",
        answer:
          "Our Privacy Policy explains how personal information is collected, processed and managed when you interact with our website, employment services, advertising services and other initiatives.",
        link: {
          label: "Read our Privacy Policy",
          href: "/privacy-policy",
        },
      },
      {
        question:
          "How can I report misleading information or a suspicious vacancy?",
        answer:
          "Contact BDI through our official communication channels and provide details of the relevant vacancy, advertisement or publication. We may review the information and take appropriate action.",
        link: {
          label: "Report a concern",
          href: "/contact",
        },
      },
      {
        question:
          "Where can I find the conditions for using the website?",
        answer:
          "Our Terms of Use explain the responsibilities of visitors, employers, advertisers and other users of the BDI website and its services.",
        link: {
          label: "Read our Terms of Use",
          href: "/terms-of-use",
        },
      },
      {
        question: "How can I contact BDI directly?",
        answer:
          "You can contact the Bauchi State Development Initiative through our official contact page or by email at info.bdi.invest@gmail.com.",
        link: {
          label: "Contact BDI",
          href: "/contact",
        },
      },
    ],
  },

];

export default function FAQPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f7f5ef] pb-20">

      {/* Page Heading */}

      <header className="border-b border-gray-200 bg-[#eef0e8]">

        <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 sm:py-14">

          <h1 className="max-w-3xl font-serif text-3xl leading-tight text-primary-dark sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
            Find information about our development initiatives,
            investment opportunities, employment services,
            advertising and partnerships.
          </p>

        </div>

      </header>

      {/* Main Content */}

      <div className="mx-auto max-w-7xl px-6 py-8 sm:px-8 sm:py-12">

        <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">

          {/* Category Navigation */}

          <aside className="min-w-0 lg:sticky lg:top-32">

            <nav
              aria-label="FAQ categories"
              className="lg:border lg:border-gray-200 lg:bg-[#fdfbf6] lg:p-5"
            >

              <h2 className="mb-4 hidden font-semibold text-primary-dark lg:block">
                Browse Topics
              </h2>

              <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">

                {categories.map((category) => (

                  <a
                    key={category.id}
                    href={`#${category.id}`}
                    className="shrink-0 whitespace-nowrap rounded-md border border-gray-300 bg-[#fdfbf6] px-4 py-2.5 text-xs font-medium text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white lg:whitespace-normal lg:border-transparent lg:bg-transparent lg:px-3 lg:py-3 lg:text-sm lg:hover:bg-[#eaf0e8] lg:hover:text-primary-dark"
                  >
                    {category.title}
                  </a>

                ))}

              </div>

            </nav>

            {/* Desktop Support Card */}

            <div className="mt-5 hidden bg-primary-dark p-6 text-white lg:block">

              <h3 className="font-serif text-xl">
                Need Assistance?
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Contact our team if you cannot find the
                information you need.
              </p>

              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-primary-dark transition-colors hover:bg-accent-light"
              >
                Contact BDI
                <ArrowRight className="h-4 w-4" />
              </Link>

            </div>

          </aside>

          {/* FAQ Categories */}

          <div className="min-w-0 space-y-12">

            {categories.map((category) => (

              <section
                key={category.id}
                id={category.id}
                className="scroll-mt-36"
              >

                <h2 className="mb-5 font-serif text-2xl leading-tight text-primary-dark sm:text-3xl">
                  {category.title}
                </h2>

                <div className="divide-y divide-gray-200 border border-gray-200 bg-[#fdfbf6]">

                  {category.questions.map((faq) => (

                    <details
                      key={faq.question}
                      name={`faq-${category.id}`}
                      className="group"
                    >

                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 transition-colors hover:bg-[#eef0e8] focus-visible:outline-2 focus-visible:outline-primary sm:px-6 [&::-webkit-details-marker]:hidden group-open:bg-[#eaf0e8]">

                        <span className="text-sm font-medium leading-relaxed text-primary-dark sm:text-base">
                          {faq.question}
                        </span>

                        <Plus className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-45" />

                      </summary>

                      <div className="px-5 pb-6 pt-4 sm:px-6">

                        <p className="text-sm leading-relaxed text-gray-600 sm:leading-[1.85]">
                          {faq.answer}
                        </p>

                        {faq.link && (

                          faq.link.external ? (

                            <a
                              href={faq.link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                            >
                              {faq.link.label}
                              <ArrowRight className="h-4 w-4 shrink-0" />
                            </a>

                          ) : (

                            <Link
                              href={faq.link.href}
                              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                            >
                              {faq.link.label}
                              <ArrowRight className="h-4 w-4 shrink-0" />
                            </Link>

                          )

                        )}

                      </div>

                    </details>

                  ))}

                </div>

              </section>

            ))}

            {/* Bottom Support Section */}

            <section className="border border-gray-200 bg-[#eaf0e8] p-6 sm:p-8">

              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

                <div>

                  <h2 className="font-serif text-2xl text-primary-dark">
                    Still have a question?
                  </h2>

                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-gray-600">
                    Our team is available to assist with investment
                    enquiries, employment opportunities, advertising
                    and institutional partnerships.
                  </p>

                </div>

                <Link
                  href="/contact"
                  className="inline-flex shrink-0 items-center justify-center gap-2 bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
                >
                  Contact Us
                  <ArrowRight className="h-4 w-4" />
                </Link>

              </div>

            </section>

          </div>

        </div>

      </div>

    </main>
  );
}