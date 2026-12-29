import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowRight,
  Plus,
  MessageCircle,
} from "lucide-react";

import {
  BDI_FAQ_CATEGORIES,
  BDI_WHATSAPP,
  BDI_WHATSAPP_CHANNEL,
} from "@/lib/bdi-faq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",

  description:
    "Find answers to frequently asked questions about BDI, investment opportunities, events, employment, advertising, humanitarian development and institutional partnerships.",
};

export default function FAQPage() {
  return (

    <main className="min-h-screen overflow-x-hidden bg-[#f7f5ef] pb-20">

      {/* PAGE HEADING */}

      <header className="border-b border-gray-200 bg-[#eef0e8]">

        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-8 sm:py-12">

          <h1 className="max-w-3xl font-serif text-3xl leading-tight text-primary-dark sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
            Find information about our development
            initiatives, upcoming events, investment
            opportunities, employment services,
            advertising and partnerships.
          </p>

        </div>

      </header>

      {/* MAIN CONTENT */}

      <div className="mx-auto max-w-7xl px-6 py-8 sm:px-8 sm:py-12">

        <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">

          {/* CATEGORY NAVIGATION */}

          <aside className="min-w-0 lg:sticky lg:top-32">

            <nav
              aria-label="FAQ categories"
              className="lg:border lg:border-gray-200 lg:bg-[#fdfbf6] lg:p-5"
            >

              <h2 className="mb-4 hidden font-semibold text-primary-dark lg:block">
                Browse Topics
              </h2>

              <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">

                {BDI_FAQ_CATEGORIES.map((category) => (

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

            {/* DESKTOP SUPPORT CARD */}

            <div className="mt-5 hidden bg-primary-dark p-6 text-white lg:block">

              <h3 className="font-serif text-xl">
                Need Assistance?
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-white/70">

                Contact our team if you cannot
                find the information you need.

              </p>

              <a
                href={BDI_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-primary-dark transition-colors hover:bg-accent-light"
              >

                <MessageCircle className="h-4 w-4" />

                WhatsApp BDI

              </a>

            </div>

          </aside>

          {/* FAQ CATEGORIES */}

          <div className="min-w-0 space-y-10 sm:space-y-12">

            {BDI_FAQ_CATEGORIES.map((category) => (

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

            {/* SUPPORT SECTION */}

            <section className="border border-gray-200 bg-[#eaf0e8] p-6 sm:p-8">

              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

                <div>

                  <h2 className="font-serif text-2xl text-primary-dark">
                    Still have a question?
                  </h2>

                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-gray-600">

                    Our team is available to assist
                    with investment enquiries, events,
                    employment opportunities,
                    advertising and institutional
                    partnerships.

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

            {/* WHATSAPP CHANNEL */}

            <section className="flex flex-col justify-between gap-5 border border-gray-200 bg-[#fdfbf6] p-5 sm:flex-row sm:items-center">

              <div>

                <h2 className="font-serif text-xl text-primary-dark">
                  Stay connected
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Follow our WhatsApp channel for events,
                  employment and development updates.
                </p>

              </div>

              <a
                href={BDI_WHATSAPP_CHANNEL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >

                Follow our channel

                <ArrowRight className="h-4 w-4" />

              </a>

            </section>

          </div>

        </div>

      </div>

    </main>

  );
}