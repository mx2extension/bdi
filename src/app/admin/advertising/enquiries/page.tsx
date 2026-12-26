import Link from "next/link";

import {
  Mail,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Inbox,
  MessageSquare,
  CheckCircle,
  FileText,
  ShieldCheck,
} from "lucide-react";

export const dynamic = "force-dynamic";

const enquiryStatuses = [
  {
    label: "New",
    description: "Recently received advertising enquiries.",
  },
  {
    label: "Reviewing",
    description: "Enquiries currently being assessed.",
  },
  {
    label: "Contacted",
    description: "Advertisers who have received an initial response.",
  },
  {
    label: "Negotiating",
    description: "Campaign terms and commercial arrangements under discussion.",
  },
  {
    label: "Accepted",
    description: "Advertising proposals that have been approved.",
  },
  {
    label: "Declined",
    description: "Proposals that will not proceed.",
  },
  {
    label: "Closed",
    description: "Completed or concluded enquiries.",
  },
];

const advertisingTypes = [
  "Banner Advertising",
  "Sponsored Content",
  "Newsletter Sponsorship",
  "Institutional Sponsorship",
  "Custom Campaign",
  "Other Advertising Opportunities",
];

export default function AdvertisingEnquiriesPage() {
  return (
    <div className="mx-auto max-w-[1500px] space-y-8">

      {/* BACK NAVIGATION */}

      <Link
        href="/admin/advertising"
        className="inline-flex items-center gap-2 text-sm font-medium text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Advertising Management
      </Link>

      {/* PAGE HEADER */}

      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">

        <div>

          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-500">
            Commercial Management
          </p>

          <h1 className="text-3xl font-semibold text-[#092E22]">
            Advertising Enquiries
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-500">
            Manage advertising requests, sponsorship proposals
            and commercial partnership enquiries submitted
            through the BDI website.
          </p>

        </div>

        <Link
          href="/advertise"
          className="inline-flex items-center gap-2 border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-primary"
        >
          View Advertising Page
          <ExternalLink className="h-4 w-4" />
        </Link>

      </div>

      {/* ENQUIRY MANAGEMENT */}

      <section className="border border-gray-200 bg-white p-8 lg:p-10">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex items-start gap-5">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#EAF3EE] text-primary">
              <Inbox className="h-7 w-7" strokeWidth={1.6} />
            </div>

            <div>

              <h2 className="text-xl font-semibold text-[#092E22]">
                Advertising Enquiry Inbox
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-500">
                Advertising enquiries submitted through the public
                website are stored in the advertising_enquiries
                database table.
              </p>

              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-500">
                Open the Supabase dashboard to review submissions,
                contact advertisers and update enquiry statuses.
              </p>

            </div>

          </div>

          <a
            href="https://supabase.com/dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-3 bg-primary px-6 py-4 text-sm font-medium text-white"
          >
            Open Enquiry Records
            <ExternalLink className="h-4 w-4" />
          </a>

        </div>

      </section>

      {/* WORKFLOW */}

      <section className="border border-gray-200 bg-white p-6">

        <h2 className="text-xl font-semibold text-[#092E22]">
          Enquiry Management Workflow
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Existing database statuses for managing commercial enquiries.
        </p>

        <div className="mt-6 divide-y divide-gray-100">

          {enquiryStatuses.map((status, index) => (

            <div
              key={status.label}
              className="flex items-center gap-5 py-5"
            >

              <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-gray-50 text-sm font-medium text-gray-600">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="flex-1">

                <h3 className="text-sm font-semibold text-gray-800">
                  {status.label}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {status.description}
                </p>

              </div>

              <ArrowRight className="h-4 w-4 shrink-0 text-gray-400" />

            </div>

          ))}

        </div>

      </section>

      {/* ADVERTISING TYPES */}

      <section className="border border-gray-200 bg-white p-6">

        <h2 className="text-xl font-semibold text-[#092E22]">
          Advertising Enquiry Categories
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-2">

          {advertisingTypes.map((type) => (

            <div
              key={type}
              className="flex items-center gap-3 border border-gray-200 p-5"
            >

              <FileText className="h-5 w-5 shrink-0 text-primary" />

              <span className="text-sm font-medium text-gray-800">
                {type}
              </span>

            </div>

          ))}

        </div>

      </section>

      {/* ADMINISTRATIVE GUIDANCE */}

      <div className="grid gap-4 md:grid-cols-3">

        {[
          {
            icon: Mail,
            title: "Review Submissions",
            description:
              "Review the advertiser's details, proposed budget and campaign requirements.",
          },
          {
            icon: MessageSquare,
            title: "Contact Advertisers",
            description:
              "Discuss placement availability, commercial terms and campaign duration.",
          },
          {
            icon: CheckCircle,
            title: "Approve Campaigns",
            description:
              "Create approved advertising campaigns using the campaign management table.",
          },
        ].map((item) => (

          <div
            key={item.title}
            className="border border-gray-200 bg-white p-6"
          >

            <item.icon className="mb-5 h-6 w-6 text-primary" />

            <h3 className="font-semibold text-[#092E22]">
              {item.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              {item.description}
            </p>

          </div>

        ))}

      </div>

      {/* PRIVACY */}

      <section className="flex items-start gap-4 border border-gray-200 bg-white p-6">

        <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-primary" />

        <div>

          <h3 className="font-semibold text-[#092E22]">
            Advertiser Privacy
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-gray-500">
            Advertiser contact information, budgets, messages
            and internal administrative notes are confidential.
            These records are not accessible through the
            website's anonymous database connection.
          </p>

        </div>

      </section>

    </div>
  );
}