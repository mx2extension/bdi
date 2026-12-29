import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how the Bauchi State Development Initiative collects, processes and protects personal information across its website and digital services.",
};

const contents = [
  ["introduction", "Introduction"],
  ["information", "Information we collect"],
  ["processing", "Use of information"],
  ["careers", "Careers and employment"],
  ["events", "Events and event submissions"],
  ["advertising", "Advertising services"],
  ["partnerships", "Partnerships and inclusion"],
  ["cookies", "Cookies and analytics"],
  ["sharing", "Data sharing"],
  ["transfers", "International transfers"],
  ["retention", "Data retention"],
  ["security", "Data security"],
  ["rights", "Your rights"],
  ["changes", "Policy changes"],
  ["contact", "Contact us"],
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#f7f5ef] pb-20">
      {/* PAGE HEADING */}

      <header className="border-b border-gray-200 bg-[#eef0e8]">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:px-8 sm:py-14">
          <h1 className="font-serif text-4xl leading-tight text-primary-dark sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
            How we collect, use, manage and protect personal
            information across the BDI website.
          </p>

          <p className="mt-5 text-xs text-gray-500">
            Last updated: 29 December 2026
          </p>
        </div>
      </header>

      {/* MAIN CONTENT */}

      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 sm:py-14">
        <div className="grid items-start gap-12 lg:grid-cols-[240px_minmax(0,1fr)]">
          {/* DESKTOP NAVIGATION */}

          <aside className="hidden lg:sticky lg:top-32 lg:block">
            <nav
              aria-label="Privacy policy contents"
              className="border border-gray-200 bg-[#fdfbf6] p-5"
            >
              <h2 className="mb-4 text-sm font-semibold text-primary-dark">
                On this page
              </h2>

              <div className="space-y-3">
                {contents.map(([id, label]) => (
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
              href="/terms-of-use"
              className="mt-5 block text-sm font-semibold text-primary hover:underline"
            >
              Terms of Use →
            </Link>
          </aside>

          {/* POLICY CONTENT */}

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
            {/* MOBILE CONTENTS */}

            <details className="mb-8 border border-gray-200 bg-[#fdfbf6] p-4 lg:hidden">
              <summary className="cursor-pointer text-sm font-semibold text-primary-dark">
                Policy contents
              </summary>

              <nav
                aria-label="Privacy policy contents"
                className="mt-4 space-y-2"
              >
                {contents.map(([id, label]) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="block text-sm"
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </details>

            {/* INTRODUCTION */}

            <section id="introduction">
              <h2>Introduction</h2>

              <p>
                The Bauchi State Development Initiative
                (&quot;BDI&quot;, &quot;we&quot;, &quot;us&quot; or
                &quot;our&quot;) is committed to respecting individual
                privacy and protecting personal information.
              </p>

              <p>
                This Privacy Policy explains how personal information
                is collected and processed through the BDI website,
                including our investment information, employment
                opportunities, events calendar, advertising services,
                publications, communications and development initiatives.
              </p>

              <p>
                Our approach to personal data protection is guided by
                the Nigeria Data Protection Act 2023 and other
                applicable data protection requirements.
              </p>
            </section>

            {/* INFORMATION COLLECTION */}

            <section id="information">
              <h2>Information We Collect</h2>

              <p>
                The information collected depends on the services
                you access and the information you choose to provide.
              </p>

              <h3>Personal and contact information</h3>

              <ul>
                <li>
                  Full name, email address and telephone number.
                </li>

                <li>Company or organisation name.</li>

                <li>
                  Professional and business contact information.
                </li>

                <li>Messages, enquiries and correspondence.</li>

                <li>Newsletter subscription information.</li>
              </ul>

              <h3>Employment and commercial information</h3>

              <ul>
                <li>
                  Employer and organisation details submitted when
                  posting employment opportunities.
                </li>

                <li>
                  Job descriptions, application requirements,
                  employment locations and application contact details.
                </li>

                <li>
                  Advertising requests, campaign preferences,
                  estimated budgets and commercial arrangements.
                </li>

                <li>
                  Information necessary to review, manage and verify
                  submitted opportunities or advertising requests.
                </li>
              </ul>

              <h3>Event information</h3>

              <ul>
                <li>
                  Event titles, descriptions, categories, dates,
                  venues and schedules.
                </li>

                <li>
                  Event organiser and organisation information.
                </li>

                <li>
                  Organiser contact information provided for
                  administrative review and communication.
                </li>

                <li>
                  Registration links, admission information,
                  event images and accessibility arrangements.
                </li>

                <li>
                  Information concerning event promotion,
                  sponsorship and advertising requests.
                </li>
              </ul>

              <h3>Technical information</h3>

              <ul>
                <li>IP address and basic connection information.</li>

                <li>
                  Browser, operating system and device information.
                </li>

                <li>
                  Pages visited and interactions with the website.
                </li>

                <li>
                  Information collected through cookies, browser
                  storage and analytics technologies.
                </li>
              </ul>
            </section>

            {/* USE OF INFORMATION */}

            <section id="processing">
              <h2>How We Use Personal Information</h2>

              <p>
                Personal information may be processed for the
                following purposes:
              </p>

              <ul>
                <li>Responding to enquiries and requests.</li>

                <li>
                  Reviewing, publishing and managing employment
                  opportunities.
                </li>

                <li>
                  Reviewing event submissions, communicating with
                  organisers and maintaining the public events calendar.
                </li>

                <li>
                  Processing advertising enquiries and administering
                  agreed campaigns.
                </li>

                <li>
                  Managing event promotion and sponsorship arrangements.
                </li>

                <li>
                  Facilitating investment-related communications
                  and institutional engagements.
                </li>

                <li>
                  Providing newsletters and updates where the
                  appropriate permission has been obtained.
                </li>

                <li>
                  Maintaining website security and preventing misuse,
                  fraud and unauthorised access.
                </li>

                <li>
                  Understanding website performance and improving
                  our services.
                </li>

                <li>Meeting applicable legal obligations.</li>
              </ul>

              <h3>Lawful grounds for processing</h3>

              <p>
                Depending on the activity, we process information
                on the basis of consent, steps requested before
                entering an agreement, performance of an agreement,
                compliance with legal obligations, or legitimate
                interests that do not override individual rights.
              </p>

              <p>
                Newsletter subscriptions and optional analytics that
                require consent must be based on an appropriate choice
                by the user.
              </p>
            </section>

            {/* CAREERS */}

            <section id="careers">
              <h2>Careers and Employment Opportunities</h2>

              <p>
                BDI provides a platform through which employers and
                organisations can submit employment opportunities
                for review and publication.
              </p>

              <h3>Information submitted by employers</h3>

              <p>
                Information collected may include employer contact
                details, vacancy descriptions, application instructions,
                eligibility requirements and accessibility arrangements.
              </p>

              <p>
                Approved vacancy information, including application
                contact details designated for publication, may be
                made publicly accessible to job seekers.
              </p>

              <p>
                Private administrative information and vacancy
                management credentials are not intended for
                public publication.
              </p>

              <h3>Vacancy management credentials</h3>

              <p>
                Employers may receive a vacancy reference and
                management access code when submitting an opportunity.
                These credentials should be stored securely and used
                only by authorised representatives of the employer.
              </p>

              <p>
                If a management code is lost, employers may contact
                BDI for assistance. Additional information may be
                requested to verify their authority to manage the vacancy.
              </p>

              <h3>Job seekers</h3>

              <p>
                Where a vacancy directs applicants to an external
                employer, email address, telephone number or application
                website, information subsequently provided to that
                employer is governed by the employer&apos;s own
                privacy practices.
              </p>

              <p>
                Applicants should avoid sharing unnecessary sensitive
                information, financial details or identification
                documents through unverified channels.
              </p>
            </section>

            {/* EVENTS */}

            <section id="events">
              <h2>Events and Event Submissions</h2>

              <p>
                BDI maintains an events calendar to help individuals,
                businesses, institutions and communities discover
                upcoming activities across Bauchi State.
              </p>

              <h3>Information submitted by organisers</h3>

              <p>
                Event organisers may submit event details, descriptions,
                schedules, venue information, registration instructions,
                attendance requirements and promotional materials.
              </p>

              <p>
                Organisers may also provide their name, email address
                and telephone number for administrative communication,
                verification and management of event submissions.
              </p>

              <h3>Public event information</h3>

              <p>
                Once an event is approved, information intended for
                public display may appear within the events calendar,
                individual event pages, the BDI homepage and relevant
                promotional sections of the website.
              </p>

              <p>
                Organiser contact information provided specifically
                for administrative review is intended for authorised
                BDI personnel and is not intended for automatic
                public publication.
              </p>

              <p>
                Organisers should not include confidential personal
                information, private identification documents or
                other sensitive information within public event
                descriptions or promotional materials.
              </p>

              <h3>Event updates and removal</h3>

              <p>
                Organisers may contact BDI to request corrections,
                schedule changes, cancellation notices or removal
                of their published event.
              </p>

              <p>
                BDI may request reasonable verification of an
                organiser&apos;s authority before making changes
                to a submitted event.
              </p>

              <h3>External registration and attendance</h3>

              <p>
                Events may include links to external registration
                websites, ticketing services, organiser platforms
                or payment services.
              </p>

              <p>
                Information submitted directly to an external
                organiser or registration service is governed by
                that service&apos;s own privacy practices.
              </p>

              <p>
                Unless expressly stated otherwise, BDI provides
                information about the event and does not directly
                manage attendee registration, payment or participation.
              </p>

              <h3>Featured and sponsored events</h3>

              <p>
                Event organisers may request additional promotional
                visibility through featured event listings,
                sponsored placements or advertising campaigns.
              </p>

              <p>
                Approved promotional materials and sponsorship
                designations may be publicly displayed. Private
                commercial negotiations and administrative records
                are intended for authorised management purposes.
              </p>

              <p>
                Visit our{" "}
                <Link href="/events">events calendar</Link>
                {" "}or{" "}
                <Link href="/events/submit">submit an event</Link>
                {" "}for review.
              </p>
            </section>

            {/* ADVERTISING */}

            <section id="advertising">
              <h2>Advertising and Commercial Services</h2>

              <p>
                Individuals and organisations requesting advertising,
                sponsorship or commercial partnerships may provide
                contact details, business information, campaign
                objectives, advertising materials and budget preferences.
              </p>

              <p>
                This information is used to evaluate requests,
                communicate with advertisers, agree commercial
                arrangements and administer approved campaigns.
              </p>

              <p>
                Published advertisement materials may include the
                advertiser&apos;s name, promotional images, approved
                campaign information and destination website links.
              </p>

              <p>
                Advertisements may appear on relevant pages,
                including the homepage, careers platform, events
                calendar, investment information and news pages.
              </p>

              <p>
                Private advertising enquiries, commercial negotiations
                and internal administrative notes are intended for
                authorised management purposes, rather than public display.
              </p>

              <p>
                Where campaign measurement is enabled, advertising
                interactions may be recorded to assess advertisement
                visibility and performance.
              </p>

              <p>
                Learn more about our{" "}
                <Link href="/advertise">advertising services</Link>.
              </p>
            </section>

            {/* PARTNERSHIPS */}

            <section id="partnerships">
              <h2>Humanitarian Activities and Partnerships</h2>

              <p>
                BDI collaborates with organisations, including
                ELI7 Foundation and FindOneCampus, to support
                economic participation, humanitarian development,
                education, entrepreneurship and inclusive opportunities.
              </p>

              <p>
                Personal information may be processed in connection
                with relevant collaborative activities where necessary
                and supported by an appropriate lawful basis.
              </p>

              <p>
                Participation in a BDI initiative does not automatically
                authorise every partner organisation to access your
                personal information.
              </p>

              <h3>Disability inclusion and sensitive information</h3>

              <p>
                Employers and event organisers may voluntarily indicate
                whether their opportunities or activities are inclusive
                of persons with disabilities and identify available
                accessibility arrangements.
              </p>

              <p>
                These descriptions do not require job seekers or
                event attendees to disclose their individual medical
                conditions or disability status to BDI.
              </p>

              <p>
                Where individual health or disability information is
                necessary for a specific programme, such information
                must be handled with appropriate safeguards and a
                lawful ground for processing sensitive personal data.
              </p>

              <h3>Children and vulnerable individuals</h3>

              <p>
                Activities involving children or individuals requiring
                additional protection must respect their privacy,
                dignity and applicable safeguarding requirements.
              </p>

              <p>
                Where consent is relied upon and applicable law
                requires parental or guardian authorisation, that
                authorisation must be obtained.
              </p>
            </section>

            {/* COOKIES */}

            <section id="cookies">
              <h2>Cookies and Website Analytics</h2>

              <p>
                BDI uses cookies and related browser technologies
                to support website functionality, understand website
                performance and improve visitor experience.
              </p>

              <h3>Essential technologies</h3>

              <p>
                These support necessary website functions, secure
                administrative access and user preferences, including
                remembering dismissed advertisements where applicable.
              </p>

              <h3>Analytics technologies</h3>

              <p>
                The website uses analytics services such as Google
                Analytics to understand website visits, navigation
                patterns and interactions.
              </p>

              <p>
                Analytics information may include device characteristics,
                approximate geographic information, traffic sources
                and website usage activity.
              </p>

              <h3>Advertising technologies</h3>

              <p>
                Advertisements may be delivered directly by BDI or,
                where enabled, through third-party advertising services.
                Such services may process information in accordance
                with their own privacy requirements.
              </p>

              <p>
                Third-party advertising services may use cookies,
                browser identifiers or related technologies for
                advertisement delivery, frequency management and
                performance measurement.
              </p>

              <h3>Managing your preferences</h3>

              <p>
                You can manage cookies through available website
                preference controls, where provided, and through your
                browser settings.
              </p>

              <p>
                Where consent is required, optional tracking should
                not begin before consent has been obtained.
                You may withdraw that consent.
              </p>

              <p>
                Additional information about Google&apos;s data
                practices is available in its{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Privacy Policy
                </a>
                .
              </p>
            </section>

            {/* DATA SHARING */}

            <section id="sharing">
              <h2>Data Sharing and Third-Party Services</h2>

              <p>
                BDI does not sell or rent personal information.
              </p>

              <p>
                Information may be shared with authorised personnel
                and service providers where necessary to deliver
                services, operate the website or meet legal obligations.
              </p>

              <p>
                Our technology and communication providers may include:
              </p>

              <ul>
                <li>
                  Supabase — database and administration infrastructure.
                </li>

                <li>
                  Netlify — website hosting and delivery.
                </li>

                <li>
                  Cloudinary — image and media delivery.
                </li>

                <li>
                  Google — analytics, email and related services.
                </li>

                <li>
                  Communication providers used for email, telephone
                  and messaging services.
                </li>
              </ul>

              <p>
                Information may also be disclosed where necessary
                to comply with lawful requests, protect individual
                rights, investigate misuse or address security incidents.
              </p>
            </section>

            {/* INTERNATIONAL TRANSFERS */}

            <section id="transfers">
              <h2>International Data Transfers</h2>

              <p>
                Some service providers may process or store
                information outside Nigeria.
              </p>

              <p>
                International transfers of personal information
                must be supported by an applicable lawful transfer
                mechanism and appropriate protections under Nigerian
                data protection requirements.
              </p>

              <p>
                You may contact BDI for additional information
                concerning the safeguards applicable to your data.
              </p>
            </section>

            {/* RETENTION */}

            <section id="retention">
              <h2>Data Retention</h2>

              <p>
                Personal information is to be retained only for as
                long as reasonably necessary for the purpose for
                which it was collected or for a lawful continuing
                administrative, contractual or legal purpose.
              </p>

              <p>
                Retention will depend on the nature of the information,
                the status of an enquiry, vacancy, event or commercial
                arrangement, applicable legal requirements and
                legitimate record-keeping needs.
              </p>

              <p>
                Newsletter information may be retained while your
                subscription remains active. Information necessary
                to respect an unsubscribe request may be retained
                afterwards.
              </p>

              <p>
                Closing a public vacancy, event or advertisement
                removes it from active publication or display but
                does not necessarily mean that associated
                administrative records are immediately erased.
              </p>

              <p>
                Past event information may be retained for historical,
                editorial or public information purposes where appropriate.
              </p>

              <p>
                You may contact BDI for information about the
                retention period applicable to your records.
              </p>
            </section>

            {/* SECURITY */}

            <section id="security">
              <h2>Data Security</h2>

              <p>
                BDI is committed to maintaining appropriate
                organisational and technical measures to protect
                personal information from unauthorised access,
                accidental loss, misuse and disclosure.
              </p>

              <p>
                Employers and authorised users are responsible
                for maintaining the confidentiality of their
                management credentials.
              </p>

              <p>
                Event organisers should retain their submission
                reference and use authorised communication channels
                when requesting changes to an event.
              </p>

              <p>
                Although reasonable precautions are necessary,
                no digital platform or internet transmission can
                guarantee absolute security.
              </p>
            </section>

            {/* RIGHTS */}

            <section id="rights">
              <h2>Your Data Protection Rights</h2>

              <p>
                Subject to applicable Nigerian data protection law,
                you may exercise rights including:
              </p>

              <ul>
                <li>
                  Requesting confirmation of whether your personal
                  information is being processed.
                </li>

                <li>Accessing your personal information.</li>

                <li>
                  Requesting correction of inaccurate or incomplete
                  information.
                </li>

                <li>
                  Requesting deletion or restriction of personal
                  information where applicable.
                </li>

                <li>
                  Objecting to certain forms of processing,
                  including direct marketing.
                </li>

                <li>
                  Withdrawing consent where processing is based
                  on your consent.
                </li>

                <li>
                  Requesting data portability where applicable.
                </li>

                <li>
                  Challenging qualifying automated decisions
                  affecting you.
                </li>
              </ul>

              <p>
                Vacancy submissions, event submissions and advertising
                requests are intended to be reviewed by authorised BDI
                administrators. This policy does not describe any
                solely automated decision-making system that determines
                eligibility for these services.
              </p>

              <p>
                You also have the right to submit a complaint to the{" "}
                <a
                  href="https://ndpc.gov.ng"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Nigeria Data Protection Commission (NDPC)
                </a>
                .
              </p>
            </section>

            {/* POLICY CHANGES */}

            <section id="changes">
              <h2>Changes to This Privacy Policy</h2>

              <p>
                This policy may be updated to reflect changes to
                our services, technology, partnerships or applicable
                legal requirements.
              </p>

              <p>
                The latest version will be made available on this
                page together with its revision date.
              </p>
            </section>

            {/* CONTACT */}

            <section
              id="contact"
              className="border border-gray-200 bg-[#fdfbf6] p-6 sm:p-8"
            >
              <h2>Contact and Privacy Enquiries</h2>

              <p>
                For questions about your personal information,
                privacy concerns or requests to exercise your
                data protection rights, please contact:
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

              <Link href="/contact">Contact BDI</Link>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}