import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms governing the use of the Bauchi State Development Initiative website, investment publications, employment opportunities and advertising services.",
};

export default function TermsOfUsePage() {
  return (
    <main className="min-h-screen bg-[#f7f5ef] pb-20">

      {/* Page Heading */}

      <header className="border-b border-gray-200 bg-[#eef0e8]">

        <div className="mx-auto max-w-5xl px-6 py-10 sm:px-8 sm:py-14">

          <h1 className="font-serif text-4xl leading-tight text-primary-dark sm:text-5xl">
            Terms of Use
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
            Conditions governing access to and use of the
            BDI website, information and digital services.
          </p>

          <p className="mt-5 text-xs text-gray-500">
            Last updated: 27 December 2026
          </p>

        </div>

      </header>

      {/* Main Content */}

      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 sm:py-14">

        <div className="grid items-start gap-12 lg:grid-cols-[240px_minmax(0,1fr)]">

          {/* Navigation */}

          <aside className="hidden lg:sticky lg:top-32 lg:block">

            <nav
              aria-label="Terms of use contents"
              className="border border-gray-200 bg-[#fdfbf6] p-5"
            >

              <h2 className="mb-4 text-sm font-semibold text-primary-dark">
                On this page
              </h2>

              <div className="space-y-3">

                {[
                  ["acceptance", "Acceptance of terms"],
                  ["about", "About BDI"],
                  ["website-use", "Use of the website"],
                  ["investments", "Investment information"],
                  ["publications", "Intellectual property"],
                  ["careers", "Employment services"],
                  ["employers", "Employer responsibilities"],
                  ["inclusion", "Inclusive employment"],
                  ["advertising", "Advertising services"],
                  ["partnerships", "Institutional partnerships"],
                  ["external", "External websites"],
                  ["moderation", "Content moderation"],
                  ["liability", "Limitation of liability"],
                  ["privacy", "Privacy"],
                  ["law", "Governing law"],
                  ["changes", "Changes to terms"],
                  ["contact", "Contact"],
                ].map(([id, label]) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="block text-sm leading-relaxed text-gray-600 transition-colors hover:text-primary"
                  >
                    {label}
                  </a>
                ))}

              </div>

            </nav>

            <Link
              href="/privacy-policy"
              className="mt-5 block text-sm font-semibold text-primary hover:underline"
            >
              Privacy Policy →
            </Link>

          </aside>

          {/* Terms Content */}

          <article
            className="
              min-w-0 text-[15px] leading-[1.85] text-gray-700
              [&_section]:scroll-mt-36
              [&_section]:mb-10
              [&_h2]:mb-4
              [&_h2]:font-serif
              [&_h2]:text-2xl
              [&_h2]:text-primary-dark
              [&_h3]:mb-3
              [&_h3]:mt-6
              [&_h3]:font-semibold
              [&_h3]:text-primary-dark
              [&_p]:mb-4
              [&_ul]:mb-5
              [&_ul]:list-disc
              [&_ul]:space-y-2
              [&_ul]:pl-6
              [&_a]:break-words
              [&_a]:text-primary
              [&_a]:underline
            "
          >

            <section id="acceptance">

              <h2>Acceptance of Terms</h2>

              <p>
                These Terms of Use govern your access to and use
                of the Bauchi State Development Initiative
                (&quot;BDI&quot;) website and its associated
                digital services.
              </p>

              <p>
                By using this website, submitting information
                or requesting services, you agree to comply
                with the applicable provisions of these terms.
              </p>

              <p>
                If you do not agree with these terms, you should
                discontinue use of the website and its services.
              </p>

            </section>

            <section id="about">

              <h2>About the Bauchi State Development Initiative</h2>

              <p>
                BDI is a development initiative focused on economic
                transformation, investment facilitation, research,
                entrepreneurship, employment opportunities and
                sustainable development in Bauchi State and beyond.
              </p>

              <p>
                Through its activities and collaborations, BDI
                connects individuals, businesses and institutions
                with information, opportunities and development
                initiatives.
              </p>

              <p>
                Information published by BDI should not be interpreted
                as an official government decision, regulatory
                authorisation or guarantee of government support
                unless expressly identified and supported as such.
              </p>

            </section>

            <section id="website-use">

              <h2>Acceptable Use of the Website</h2>

              <p>
                You agree to use this website responsibly and
                for lawful purposes.
              </p>

              <p>
                Users must not:
              </p>

              <ul>

                <li>
                  Submit fraudulent, deceptive or misleading information.
                </li>

                <li>
                  Impersonate individuals, businesses or public institutions.
                </li>

                <li>
                  Publish unlawful, discriminatory or abusive content.
                </li>

                <li>
                  Attempt to obtain unauthorised access to administrative
                  systems or restricted information.
                </li>

                <li>
                  Interfere with the security, operation or availability
                  of the website.
                </li>

                <li>
                  Harvest personal information for unsolicited
                  marketing, fraud or other unauthorised purposes.
                </li>

                <li>
                  Use the platform to promote unlawful financial
                  schemes or deceptive commercial activities.
                </li>

              </ul>

            </section>

            <section id="investments">

              <h2>Investment Information and Disclaimer</h2>

              <p>
                Investment sector profiles, research publications,
                economic analyses and opportunities presented through
                the BDI Investment Map are provided for general
                informational and development purposes.
              </p>

              <p>
                Such information does not constitute personalised
                investment, financial, tax or legal advice,
                nor does it constitute an offer to sell or
                solicitation to purchase securities.
              </p>

              <p>
                Published proposals may describe preliminary concepts,
                identified opportunities, research findings or potential
                development frameworks.
              </p>

              <p>
                Publication does not guarantee commercial viability,
                funding availability, regulatory approval,
                land availability, government support or
                financial returns.
              </p>

              <p>
                Prospective investors are responsible for carrying
                out independent due diligence and obtaining
                appropriate professional and regulatory advice
                before entering any commercial arrangement.
              </p>

              <p>
                Interested organisations may contact BDI to
                discuss published opportunities and potential
                collaborations.
              </p>

            </section>

            <section id="publications">

              <h2>Research Publications and Intellectual Property</h2>

              <p>
                Original research, investment frameworks, written
                publications, branding, graphics and other materials
                published by BDI remain subject to the intellectual
                property rights of BDI or their respective owners.
              </p>

              <p>
                Investment Map publications are made available
                for online reading and consideration.
              </p>

              <p>
                Except where permitted by applicable law or
                authorised by the relevant rights holder, users
                must not reproduce, redistribute, sell, misrepresent
                or commercially exploit protected content without
                prior written permission.
              </p>

              <p>
                Third-party materials and organisational trademarks
                remain the property of their respective owners.
              </p>

              <p>
                Users who wish to obtain additional research,
                supporting materials or discuss the implementation
                of a published proposal should contact BDI directly.
              </p>

            </section>

            <section id="careers">

              <h2>Careers and Employment Opportunities</h2>

              <p>
                BDI provides an employment opportunity platform
                featuring vacancies from BDI and external employers,
                businesses and organisations.
              </p>

              <p>
                External vacancies are submitted for administrative
                review before publication.
              </p>

              <p>
                BDI facilitates access to employment information
                but does not generally act as the hiring employer,
                employment agent or party to an employment
                agreement between an external organisation
                and a job applicant.
              </p>

              <p>
                The respective employer remains responsible for
                its application process, recruitment decisions,
                employment conditions and communications with applicants.
              </p>

              <p>
                Publication of an opportunity does not guarantee
                employment, selection for an interview or the
                continuing availability of a vacancy.
              </p>

              <p>
                Applicants should independently verify the identity
                of prospective employers and exercise caution
                when requests for personal documents, payments
                or financial information are made.
              </p>

            </section>

            <section id="employers">

              <h2>Employer Responsibilities</h2>

              <p>
                Employers submitting opportunities must provide
                accurate, lawful and relevant employment information.
              </p>

              <p>
                By submitting a vacancy, an employer confirms
                that they are authorised to represent the
                organisation concerned and to provide the
                submitted information for publication.
              </p>

              <h3>Vacancy submissions and approval</h3>

              <ul>

                <li>
                  New external vacancies are subject to BDI review.
                </li>

                <li>
                  Submission does not guarantee approval or publication.
                </li>

                <li>
                  Material updates to approved vacancies may
                  require further administrative approval.
                </li>

                <li>
                  BDI may request additional information before
                  publishing an opportunity.
                </li>

              </ul>

              <h3>Vacancy management codes</h3>

              <p>
                Employers may receive a vacancy reference and
                management access code to manage their submitted
                opportunity.
              </p>

              <p>
                These credentials authorise access only to the
                associated vacancy and must not be used to
                attempt access to other records or administrative
                services.
              </p>

              <p>
                Employers are responsible for securely retaining
                their credentials and restricting access to
                authorised representatives.
              </p>

              <h3>Lost credentials</h3>

              <p>
                Employers who lose their management credentials
                should contact BDI through the official contact
                channels.
              </p>

              <p>
                BDI may require appropriate verification before
                assisting with the recovery or management
                of a vacancy.
              </p>

              <h3>Closing an opportunity</h3>

              <p>
                Employers should close or remove vacancies once
                the positions have been filled, the application
                deadline has passed or recruitment is no longer active.
              </p>

              <p>
                Employers requesting urgent review of updates
                may contact BDI after submitting their changes.
                An expedited review does not guarantee approval
                or publication within a specific period.
              </p>

            </section>

            <section id="inclusion">

              <h2>Disability Inclusion and Equal Opportunity</h2>

              <p>
                BDI promotes inclusive economic participation
                and access to employment opportunities for
                women, girls, persons with disabilities and
                individuals from underserved communities.
              </p>

              <p>
                Employers may voluntarily identify vacancies
                that provide inclusive employment opportunities,
                accessible working conditions or appropriate
                accommodations for persons with disabilities.
              </p>

              <p>
                An inclusion badge indicates information
                supplied by the employer concerning the
                accessibility or inclusiveness of a vacancy.
              </p>

              <p>
                It does not constitute independent certification
                of workplace accessibility or a guarantee
                that every individual accommodation requirement
                can be met.
              </p>

              <p>
                Employers remain responsible for complying
                with applicable employment, disability rights
                and non-discrimination requirements.
              </p>

              <p>
                The optional inclusion designation does not
                remove or reduce an employer&apos;s existing
                legal obligations.
              </p>

            </section>

            <section id="advertising">

              <h2>Advertising and Commercial Partnerships</h2>

              <p>
                BDI offers advertising, sponsorship and
                commercial visibility opportunities through
                designated placements across its digital platform.
              </p>

              <h3>Advertising enquiries</h3>

              <p>
                Advertisers may submit requests specifying
                their preferred advertisement placement,
                campaign type, estimated budget and
                intended campaign duration.
              </p>

              <p>
                An advertising enquiry does not automatically
                constitute a confirmed advertising agreement.
              </p>

              <h3>Campaign approval</h3>

              <ul>

                <li>
                  All advertising materials are subject to
                  administrative review.
                </li>

                <li>
                  BDI may reject advertisements that are
                  misleading, unlawful, offensive or inconsistent
                  with its platform standards.
                </li>

                <li>
                  Approval of an advertising enquiry does not
                  automatically activate a campaign.
                </li>

                <li>
                  Campaign activation is subject to agreed
                  commercial terms and scheduling.
                </li>

              </ul>

              <h3>Placement and advertisement rotation</h3>

              <p>
                Advertisements are displayed within their
                designated placements and may be rotated
                alongside other approved campaigns.
              </p>

              <p>
                Unless expressly agreed in writing, the purchase
                of a placement does not constitute exclusive
                ownership or uninterrupted visibility of that
                advertising space.
              </p>

              <p>
                Advertisement visibility may vary according to
                device type, website layout, available placements,
                campaign schedule, browser settings and visitor actions.
              </p>

              <h3>Campaign duration and payments</h3>

              <p>
                Advertising fees, payment arrangements,
                campaign duration, starting dates, expiry dates
                and other commercial conditions are determined
                through the applicable campaign agreement.
              </p>

              <p>
                Cancellation, extension and refund arrangements
                are subject to the agreed campaign conditions
                and applicable law.
              </p>

              <h3>Advertisement performance</h3>

              <p>
                Advertising services provide visibility
                opportunities but do not guarantee a particular
                number of customers, enquiries, sales, clicks
                or commercial outcomes unless expressly agreed
                in writing.
              </p>

              <p>
                Any available performance statistics should
                be understood in the context of the measurement
                methods and technical limitations involved.
              </p>

              <h3>Advertiser responsibilities</h3>

              <p>
                Advertisers must have the necessary rights,
                permissions and authorisations to use their
                submitted advertising materials.
              </p>

              <p>
                Advertisers remain responsible for their
                products, services, promotional claims and
                destination websites.
              </p>

            </section>

            <section id="partnerships">

              <h2>Institutional and Humanitarian Partnerships</h2>

              <p>
                BDI works with businesses, humanitarian
                organisations, institutions and development
                partners to advance its economic and
                social development objectives.
              </p>

              <p>
                Collaborative initiatives may include activities
                undertaken with ELI7 Foundation and FindOneCampus
                to support inclusive development, education,
                entrepreneurship, skills development and
                economic participation.
              </p>

              <p>
                Each participating organisation remains
                responsible for its respective services,
                commitments and activities unless otherwise
                established through a specific agreement.
              </p>

              <p>
                References to organisations, institutions or
                public authorities do not automatically imply
                endorsement, funding commitments or legal
                responsibility for every activity published
                on the BDI website.
              </p>

            </section>

            <section id="external">

              <h2>External Websites and Third-Party Services</h2>

              <p>
                The BDI website may contain links to external
                employers, advertisers, partner organisations,
                government resources and other third-party websites.
              </p>

              <p>
                Third-party services operate under their own
                terms, privacy policies and commercial conditions.
              </p>

              <p>
                Users should independently evaluate external
                services before submitting personal information,
                entering agreements or making payments.
              </p>

              <p>
                The inclusion of a third-party link should not
                be interpreted as a guarantee of the quality,
                accuracy or continued availability of the
                external service.
              </p>

            </section>

            <section id="moderation">

              <h2>Content Moderation and Availability</h2>

              <p>
                BDI may review, correct, reject, suspend,
                archive or remove content where reasonably
                necessary to maintain the accuracy, safety,
                integrity and lawful operation of the platform.
              </p>

              <p>
                This includes employment opportunities,
                advertisements, investment information
                and other submitted or published materials.
              </p>

              <p>
                Website functionality and service availability
                may change due to maintenance, technical
                limitations, policy changes or operational
                requirements.
              </p>

            </section>

            <section id="liability">

              <h2>Limitation of Liability</h2>

              <p>
                BDI aims to provide useful and accurate information,
                but information published on the website may
                change or become outdated.
              </p>

              <p>
                To the extent permitted by applicable law, BDI
                shall not be responsible for losses arising solely
                from independent investment decisions, external
                recruitment arrangements, third-party transactions
                or reliance on information without appropriate
                independent verification.
              </p>

              <p>
                Nothing in these terms excludes or limits
                liability in circumstances where such exclusion
                or limitation is prohibited by law.
              </p>

              <p>
                Nothing in these terms removes any mandatory
                statutory rights available to users.
              </p>

            </section>

            <section id="privacy">

              <h2>Privacy and Personal Information</h2>

              <p>
                The collection and processing of personal
                information through the BDI website is addressed
                in our{" "}
                <Link href="/privacy-policy">
                  Privacy Policy
                </Link>.
              </p>

              <p>
                Users submitting information on behalf of
                another person or organisation must have
                appropriate authority to provide that information.
              </p>

            </section>

            <section id="law">

              <h2>Governing Law and Dispute Resolution</h2>

              <p>
                These terms are governed by the applicable
                laws of the Federal Republic of Nigeria.
              </p>

              <p>
                Users are encouraged to contact BDI to seek
                an amicable resolution of any concerns or
                disputes arising from the use of the platform.
              </p>

              <p>
                Unresolved disputes may be referred to a
                Nigerian court or tribunal with appropriate
                jurisdiction, subject to applicable statutory
                rights and any relevant contractual arrangements.
              </p>

            </section>

            <section id="changes">

              <h2>Changes to These Terms</h2>

              <p>
                BDI may update these terms to reflect changes
                in its services, operational requirements
                or applicable legal obligations.
              </p>

              <p>
                Updated terms will be published on this
                page with the applicable revision date.
              </p>

              <p>
                Changes do not automatically alter existing
                commercial agreements where further consent
                or agreement is required.
              </p>

            </section>

            <section
              id="contact"
              className="border border-gray-200 bg-[#fdfbf6] p-6 sm:p-8"
            >

              <h2>Contact Information</h2>

              <p>
                For questions regarding these terms,
                published opportunities, advertising
                services or institutional collaborations,
                please contact:
              </p>

              <p>
                <strong>
                  Bauchi State Development Initiative
                </strong>
              </p>

              <p>Bauchi, Bauchi State, Nigeria.</p>

              <p>
                Email:{" "}
                <a href="mailto:info.bdi.invest@gmail.com">
                  info.bdi.invest@gmail.com
                </a>
              </p>

              <Link href="/contact">
                Contact BDI
              </Link>

            </section>

          </article>

        </div>

      </div>

    </main>
  );
}