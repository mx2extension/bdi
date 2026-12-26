"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Copy,
  Download,
  Lock,
  MessageCircle,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type JobForm = {
  employer_name: string;
  employer_website: string;
  title: string;
  department: string;
  description: string;
  requirements: string;
  location: string;
  type: string;
  workplace_type: string;
  application_email: string;
  application_phone: string;
  application_url: string;
  application_instructions: string;
  application_deadline: string;
};

type Receipt = {
  reference: string;
  management_code: string;
};

type ManagedJob = {
  ok: boolean;
  reference: string;
  status: string;
  pending_action: string | null;
  closed_at: string | null;
  is_live: boolean;
  rejection_reason: string | null;
  job: Record<string, unknown>;
};

const emptyJob: JobForm = {
  employer_name: "",
  employer_website: "",
  title: "",
  department: "",
  description: "",
  requirements: "",
  location: "",
  type: "Full-time",
  workplace_type: "On-site",
  application_email: "",
  application_phone: "",
  application_url: "",
  application_instructions: "",
  application_deadline: "",
};

const whatsappNumber =
  process.env.NEXT_PUBLIC_BDI_WHATSAPP || "2348149193063";

const inputClass =
  "w-full rounded-md border border-[#dcded7] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark disabled:opacity-50";

function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

function toPayload(job: JobForm) {
  return {
    ...job,
    requirements: job.requirements
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean),

    application_deadline: job.application_deadline
      ? `${job.application_deadline}T23:59:59.999Z`
      : null,
  };
}

function fromPayload(data: Record<string, unknown>): JobForm {
  const result = { ...emptyJob };

  for (const key of Object.keys(emptyJob) as (keyof JobForm)[]) {
    if (key === "requirements") {
      result.requirements = Array.isArray(data.requirements)
        ? data.requirements.join("\n")
        : "";
    } else if (key === "application_deadline") {
      result.application_deadline = data[key]
        ? String(data[key]).slice(0, 10)
        : "";
    } else {
      result[key] = String(data[key] ?? emptyJob[key]);
    }
  }

  return result;
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  required = false,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-gray-800">
        {label}
        {required && <span className="text-red-600"> *</span>}
      </span>

      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    </label>
  );
}

function JobFields({
  job,
  setJob,
}: {
  job: JobForm;
  setJob: (job: JobForm) => void;
}) {
  const change = (key: keyof JobForm, value: string) =>
    setJob({ ...job, [key]: value });

  return (
    <div className="space-y-8">
      <section className="rounded-lg border border-[#dedfd7] bg-[#fdfbf6] p-5 sm:p-8">
        <h2 className="mb-6 font-serif text-2xl text-primary-dark">
          Organisation information
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Organisation name"
            value={job.employer_name}
            onChange={(v) => change("employer_name", v)}
            placeholder="Company or establishment name"
            required
          />

          <Field
            label="Organisation website"
            value={job.employer_website}
            onChange={(v) => change("employer_website", v)}
            type="url"
            placeholder="https://"
          />
        </div>
      </section>

      <section className="rounded-lg border border-[#dedfd7] bg-[#fdfbf6] p-5 sm:p-8">
        <h2 className="mb-6 font-serif text-2xl text-primary-dark">
          Vacancy details
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Job title"
            value={job.title}
            onChange={(v) => change("title", v)}
            required
          />

          <Field
            label="Department"
            value={job.department}
            onChange={(v) => change("department", v)}
          />

          <Field
            label="Job location"
            value={job.location}
            onChange={(v) => change("location", v)}
            placeholder="City, state or country"
            required
          />

          <label>
            <span className="mb-2 block text-sm font-medium text-gray-800">
              Employment type
            </span>

            <select
              value={job.type}
              onChange={(e) => change("type", e.target.value)}
              className={inputClass}
            >
              {[
                "Full-time",
                "Part-time",
                "Contract",
                "Internship",
                "Temporary",
                "Volunteer",
              ].map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>

          <label>
            <span className="mb-2 block text-sm font-medium text-gray-800">
              Workplace arrangement
            </span>

            <select
              value={job.workplace_type}
              onChange={(e) => change("workplace_type", e.target.value)}
              className={inputClass}
            >
              <option>On-site</option>
              <option>Remote</option>
              <option>Hybrid</option>
            </select>
          </label>

          <Field
            label="Application deadline"
            value={job.application_deadline}
            onChange={(v) => change("application_deadline", v)}
            type="date"
          />

          <label className="sm:col-span-2">
            <span className="mb-2 block text-sm font-medium text-gray-800">
              Job description *
            </span>

            <textarea
              required
              rows={7}
              maxLength={16000}
              value={job.description}
              onChange={(e) => change("description", e.target.value)}
              placeholder="Describe the role, responsibilities and expectations."
              className={inputClass}
            />
          </label>

          <label className="sm:col-span-2">
            <span className="mb-2 block text-sm font-medium text-gray-800">
              Requirements
            </span>

            <textarea
              rows={5}
              value={job.requirements}
              onChange={(e) => change("requirements", e.target.value)}
              placeholder="Enter each requirement on a separate line."
              className={inputClass}
            />
          </label>
        </div>
      </section>

      <section className="rounded-lg border border-[#dedfd7] bg-[#fdfbf6] p-5 sm:p-8">
        <h2 className="font-serif text-2xl text-primary-dark">
          Application information
        </h2>

        <p className="mb-6 mt-2 text-sm leading-relaxed text-gray-600">
          Provide at least one contact method. These details will be
          publicly available once your vacancy is approved.
        </p>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Application email"
            value={job.application_email}
            onChange={(v) => change("application_email", v)}
            type="email"
            placeholder="recruitment@company.com"
          />

          <Field
            label="Application phone number"
            value={job.application_phone}
            onChange={(v) => change("application_phone", v)}
            type="tel"
          />

          <div className="sm:col-span-2">
            <Field
              label="Application website"
              value={job.application_url}
              onChange={(v) => change("application_url", v)}
              type="url"
              placeholder="https://"
            />
          </div>

          <label className="sm:col-span-2">
            <span className="mb-2 block text-sm font-medium text-gray-800">
              Additional application instructions
            </span>

            <textarea
              rows={4}
              maxLength={4000}
              value={job.application_instructions}
              onChange={(e) =>
                change("application_instructions", e.target.value)
              }
              placeholder="Required documents, application process or additional information."
              className={inputClass}
            />
          </label>
        </div>
      </section>
    </div>
  );
}

export default function EmployerJobPortal({
  mode,
}: {
  mode: "submit" | "manage";
}) {
  const [supabase] = useState(() => createClient());

  const [job, setJob] = useState<JobForm>({ ...emptyJob });
  const [contact, setContact] = useState({
    contact_name: "",
    contact_email: "",
    contact_phone: "",
  });

  const [consent, setConsent] = useState(false);
  const [reference, setReference] = useState("");
  const [code, setCode] = useState("");
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [managed, setManaged] = useState<ManagedJob | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const isManage = mode === "manage";

  async function copyText(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setNotice("Copied successfully.");
    } catch {
      setError("Unable to copy automatically. Please copy the text manually.");
    }
  }

  async function downloadCodes() {
    if (!receipt) return;

    try {
      const { default: JSZip } = await import("jszip");

      const zip = new JSZip();

      zip.file(
        "Vacancy-Reference.txt",
        receipt.reference
      );

      zip.file(
        "Management-Code.txt",
        receipt.management_code
      );

      zip.file(
        "Submission-Receipt.txt",
        [
          "BAUCHI STATE DEVELOPMENT INITIATIVE",
          "VACANCY SUBMISSION RECEIPT",
          "",
          `Reference: ${receipt.reference}`,
          `Organisation: ${job.employer_name}`,
          `Vacancy: ${job.title}`,
          `Submitted: ${new Date().toLocaleString()}`,
          "Status: Awaiting administrative review",
          "",
          "This receipt is not confirmation of approval.",
        ].join("\n")
      );

      zip.file(
        "Management-Instructions.txt",
        [
          "Visit https://mx2bdi.com/careers/manage-job",
          "",
          "Enter your vacancy reference and private management code.",
          "You can request updates or republication.",
          "All updates require BDI approval.",
          "You can close your vacancy immediately.",
          "",
          "Keep your management code confidential.",
          "Do not send your management code through WhatsApp.",
          "",
          `For recovery, contact BDI at https://wa.me/${whatsappNumber}`,
        ].join("\n")
      );

      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `${receipt.reference}-Credentials.zip`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setError("Unable to download the ZIP file. Please copy your codes.");
    }
  }

  async function submitJob(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setNotice("");

    if (!consent) {
      setError("Please accept the submission terms.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.rpc("bdi_submit_job", {
        p_payload: {
          ...toPayload(job),
          ...contact,
          consent_given: consent,
        },
      });

      if (error) throw error;
      if (!data?.reference || !data?.management_code) {
        throw new Error("Unable to obtain your submission credentials.");
      }

      setReceipt(data);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(
        typeof err === "object" && err !== null && "message" in err
          ? String(err.message)
          : "Unable to submit vacancy."
      );
    } finally {
      setLoading(false);
    }
  }

  async function manageJob(
    action: "view" | "update" | "close" | "reopen"
  ) {
    setError("");
    setNotice("");

    if (action === "close") {
      const confirmed = window.confirm(
        "Close this vacancy? It will disappear from public listings immediately."
      );

      if (!confirmed) return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.rpc("bdi_manage_job", {
        p_reference: reference.trim(),
        p_code: code.trim(),
        p_action: action,

        p_payload:
          action === "update" || action === "reopen"
            ? toPayload(job)
            : null,
      });

      if (error) throw error;
      if (!data?.ok) {
        throw new Error(data?.message || "Unable to access vacancy.");
      }

      setManaged(data);

      if (data.job) {
        setJob(fromPayload(data.job));
      }

      if (action === "close") {
        setNotice("Your vacancy has been closed successfully.");
      }

      if (action === "update" || action === "reopen") {
        setNotice(
          "Your request has been submitted to BDI for approval."
        );
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(
        typeof err === "object" && err !== null && "message" in err
          ? String(err.message)
          : "Unable to process your request."
      );
    } finally {
      setLoading(false);
    }
  }

  const expeditedLink = whatsappLink(
    [
      "Hello BDI,",
      "",
      "I would like to request an expedited review of my vacancy.",
      "",
      `Reference: ${receipt?.reference || managed?.reference || reference}`,
      `Organisation: ${job.employer_name}`,
      `Vacancy: ${job.title}`,
      `Request: ${managed?.pending_action || "New vacancy"}`,
    ].join("\n")
  );

  return (
    <div className="min-h-screen bg-[#f7f5ef]">
      <section className="bg-primary-dark px-6 pb-14 pt-36 text-white">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/careers"
            className="mb-7 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Careers and opportunities
          </Link>

          <h1 className="font-serif text-4xl sm:text-5xl">
            {isManage ? "Manage your vacancy" : "Post an opportunity"}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            {isManage
              ? "Access your vacancy, submit changes for review or close applications."
              : "Connect your organisation with job seekers across Bauchi, Nigeria and beyond."}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        {error && (
          <div
            role="alert"
            className="mb-6 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {notice && (
          <div
            role="status"
            className="mb-6 rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-800"
          >
            {notice}
          </div>
        )}

        {!isManage && receipt ? (
          <div className="mx-auto max-w-2xl rounded-xl border border-[#dedfd7] bg-[#fdfbf6] p-6 sm:p-10">
            <CheckCircle2 className="mb-5 h-12 w-12 text-primary" />

            <h2 className="font-serif text-3xl text-primary-dark">
              Submission received
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              Your vacancy is awaiting review. Save both credentials below
              before leaving this page.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  label: "Vacancy reference",
                  value: receipt.reference,
                },
                {
                  label: "Private management code",
                  value: receipt.management_code,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-md border border-gray-200 bg-white p-4"
                >
                  <p className="mb-2 text-sm text-gray-500">
                    {item.label}
                  </p>

                  <div className="flex items-center justify-between gap-3">
                    <code className="min-w-0 select-all break-all font-mono text-sm font-semibold text-primary-dark">
                      {item.value}
                    </code>

                    <button
                      type="button"
                      onClick={() => copyText(item.value)}
                      className="shrink-0 rounded border border-gray-200 p-2 text-primary hover:bg-gray-50"
                      aria-label={`Copy ${item.label}`}
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() =>
                  copyText(
                    `Reference: ${receipt.reference}\nManagement code: ${receipt.management_code}`
                  )
                }
                className="inline-flex items-center gap-2 rounded-md border border-gray-300 px-5 py-3 text-sm font-medium text-primary"
              >
                <Copy className="h-4 w-4" />
                Copy both codes
              </button>

              <button onClick={downloadCodes} className={primaryButton}>
                <Download className="h-4 w-4" />
                Download credentials
              </button>
            </div>

            <div className="mt-7 rounded-md bg-[#eeeee5] p-4 text-sm leading-relaxed text-gray-700">
              <Lock className="mb-2 h-5 w-5 text-primary" />
              Keep your private management code confidential. BDI cannot
              retrieve the original code. If it is lost, contact us for
              ownership verification and a replacement.
            </div>

            <a
              href={expeditedLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              <MessageCircle className="h-5 w-5" />
              Request an expedited review on WhatsApp
            </a>

            <p className="mt-2 text-xs leading-relaxed text-gray-500">
              An expedited review does not guarantee approval.
            </p>

            <Link
              href="/careers/manage-job"
              className="mt-8 flex items-center gap-2 text-sm font-semibold text-primary"
            >
              Manage your vacancy
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : isManage && !managed ? (
          <div className="mx-auto max-w-lg rounded-xl border border-[#dedfd7] bg-[#fdfbf6] p-6 sm:p-9">
            <Lock className="mb-5 h-9 w-9 text-primary" />

            <h2 className="font-serif text-2xl text-primary-dark">
              Access vacancy
            </h2>

            <p className="mb-6 mt-3 text-sm text-gray-600">
              Enter the two credentials you received when submitting your job.
            </p>

            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                void manageJob("view");
              }}
            >
              <Field
                label="Vacancy reference"
                value={reference}
                onChange={setReference}
                placeholder="BDI-JOB-..."
                required
              />

              <Field
                label="Private management code"
                value={code}
                onChange={setCode}
                type="password"
                required
              />

              <button
                type="submit"
                disabled={loading}
                className={`${primaryButton} w-full`}
              >
                {loading ? "Checking..." : "Access vacancy"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-7 border-t border-gray-200 pt-6">
              <h3 className="text-sm font-semibold text-gray-800">
                Lost your management code?
              </h3>

              <p className="mb-4 mt-2 text-sm leading-relaxed text-gray-600">
                Contact BDI for manual ownership verification.
                Recovery may be subject to an administrative fee.
              </p>

              <a
                href={whatsappLink(
                  `Hello BDI, I need help recovering access to my vacancy.${reference ? `\nReference: ${reference}` : ""}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                <MessageCircle className="h-5 w-5" />
                Contact BDI on WhatsApp
              </a>
            </div>
          </div>
        ) : isManage && managed ? (
          <div>
            <div className="mb-8 rounded-lg border border-[#dedfd7] bg-[#fdfbf6] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-gray-500">
                    {managed.reference}
                  </p>

                  <h2 className="mt-2 font-serif text-2xl text-primary-dark">
                    {job.title}
                  </h2>

                  <p className="mt-1 text-sm text-gray-600">
                    {job.employer_name}
                  </p>
                </div>

                <span className="rounded-md bg-[#eeeee5] px-3 py-2 text-sm font-semibold text-primary-dark">
                  {managed.pending_action
                    ? "Awaiting review"
                    : managed.closed_at
                      ? "Closed"
                      : managed.is_live
                        ? "Published"
                        : managed.status === "rejected"
                          ? "Not approved"
                          : "Not published"}
                </span>
              </div>

              {managed.pending_action && (
                <div className="mt-5 text-sm">
                  <p className="mb-3 leading-relaxed text-gray-600">
                    {managed.is_live
                      ? "Your existing approved vacancy remains live while we review your changes."
                      : "Your vacancy will not be published until approved."}
                  </p>

                  <a
                    href={expeditedLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-primary"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Request expedited review
                  </a>
                </div>
              )}

              {managed.rejection_reason && (
                <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">
                  Review feedback: {managed.rejection_reason}
                </p>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();

                void manageJob(
                  managed.closed_at ? "reopen" : "update"
                );
              }}
            >
              <JobFields job={job} setJob={setJob} />

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className={primaryButton}
                >
                  {loading
                    ? "Processing..."
                    : managed.closed_at
                      ? "Request republication"
                      : "Submit changes for approval"}
                </button>

                {!managed.closed_at && (
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => void manageJob("close")}
                    className="rounded-md border border-red-200 px-5 py-3 text-sm font-semibold text-red-700 hover:bg-red-50"
                  >
                    Close vacancy
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setManaged(null);
                    setCode("");
                    setReference("");
                    setJob({ ...emptyJob });
                    setNotice("");
                    setError("");
                  }}
                  className="rounded-md border border-gray-300 px-5 py-3 text-sm text-gray-600"
                >
                  Exit management
                </button>
              </div>
            </form>
          </div>
        ) : (
          <form onSubmit={submitJob}>
            <div className="mb-8 flex items-start gap-3 rounded-lg bg-[#eaece3] p-5">
              <Briefcase className="mt-1 h-5 w-5 shrink-0 text-primary" />

              <p className="text-sm leading-relaxed text-gray-700">
                Vacancies are reviewed before publication. You will receive
                a unique reference and management code immediately after
                submission. No employer account is required.
              </p>
            </div>

            <JobFields job={job} setJob={setJob} />

            <section className="mt-8 rounded-lg border border-[#dedfd7] bg-[#fdfbf6] p-5 sm:p-8">
              <h2 className="font-serif text-2xl text-primary-dark">
                Employer verification
              </h2>

              <p className="mb-6 mt-2 text-sm leading-relaxed text-gray-600">
                These contact details are private and will only be used
                by BDI for administration, verification and recovery.
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Contact person"
                  value={contact.contact_name}
                  onChange={(v) =>
                    setContact({ ...contact, contact_name: v })
                  }
                  required
                />

                <Field
                  label="Contact email"
                  value={contact.contact_email}
                  onChange={(v) =>
                    setContact({ ...contact, contact_email: v })
                  }
                  type="email"
                  required
                />

                <Field
                  label="Contact phone number"
                  value={contact.contact_phone}
                  onChange={(v) =>
                    setContact({ ...contact, contact_phone: v })
                  }
                  type="tel"
                  required
                />
              </div>

              <label className="mt-7 flex items-start gap-3 text-sm leading-relaxed text-gray-600">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-primary"
                />

                <span>
                  I confirm that I am authorised to submit this vacancy
                  and that the information provided is accurate. I agree
                  to the BDI{" "}
                  <Link
                    href="/terms-of-use"
                    target="_blank"
                    className="text-primary underline"
                  >
                    Terms of Use
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy-policy"
                    target="_blank"
                    className="text-primary underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
            </section>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="submit"
                disabled={loading}
                className={primaryButton}
              >
                {loading ? "Submitting..." : "Submit vacancy for review"}
                <ArrowRight className="h-4 w-4" />
              </button>

              <Link
                href="/careers/manage-job"
                className="text-sm font-semibold text-primary"
              >
                Already submitted a vacancy?
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}