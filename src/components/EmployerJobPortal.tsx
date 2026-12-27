"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Download,
  KeyRound,
  MessageCircle,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

import CareerFormFields, {
  emptyCareer,
  readCareer,
  careerPayload,
} from "@/components/careers/CareerFormFields";

type PortalResult = {
  ok: boolean;
  message?: string;
  reference?: string;
  management_code?: string;
  status?: string;
  pending_action?: string | null;
  closed_at?: string | null;
  is_live?: boolean;
  rejection_reason?: string | null;
  job?: unknown;
};

const whatsapp =
  process.env.NEXT_PUBLIC_BDI_WHATSAPP || "2348149193063";

const fieldClass =
  "w-full rounded-md border border-gray-200 bg-[#fdfbf6] p-3 text-sm outline-none focus:border-primary";

const buttonClass =
  "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-50";

const secondaryClass =
  "inline-flex items-center justify-center gap-2 rounded-md border border-gray-300 px-4 py-3 text-sm font-semibold text-primary";

export default function EmployerJobPortal({
  mode,
}: {
  mode: "submit" | "manage";
}) {
  const [supabase] = useState(() => createClient());

  const [form, setForm] = useState(emptyCareer);

  const [contact, setContact] = useState({
    contact_name: "",
    contact_email: "",
    contact_phone: "",
  });

  const [reference, setReference] = useState("");
  const [code, setCode] = useState("");

  const [record, setRecord] = useState<PortalResult | null>(null);

  const [receipt, setReceipt] = useState<{
    reference: string;
    code: string;
  } | null>(null);

  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const isSubmit = mode === "submit";

  const hasApplicationMethod = () =>
    Boolean(
      form.application_email.trim() ||
      form.application_phone.trim() ||
      form.application_url.trim()
    );

  const whatsappLink = (message: string) =>
    `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
      message
    )}`;

  const errorMessage = (error: unknown) =>
    error instanceof Error
      ? error.message
      : "Something went wrong. Please try again.";

  const submitJob = async (event: React.FormEvent) => {
    event.preventDefault();

    setError("");
    setNotice("");

    if (!hasApplicationMethod()) {
      setError("Provide at least one application method.");
      return;
    }

    setBusy(true);

    try {
      const { data, error } = await supabase.rpc(
        "bdi_submit_job_with_inclusion",
        {
          p_payload: {
            ...careerPayload(form),
            contact_name: contact.contact_name.trim(),
            contact_email: contact.contact_email.trim(),
            contact_phone: contact.contact_phone.trim(),
          },
        }
      );

      const result = data as PortalResult | null;

      if (error) throw new Error(error.message);

      if (
        !result?.ok ||
        !result.reference ||
        !result.management_code
      ) {
        throw new Error(
          result?.message || "Unable to submit vacancy."
        );
      }

      setReceipt({
        reference: result.reference,
        code: result.management_code,
      });

      setNotice("Your vacancy has been submitted for approval.");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const manageRequest = async (
    action: string,
    payload: Record<string, unknown> | null = null
  ) => {
    const { data, error } = await supabase.rpc(
      "bdi_manage_job_with_inclusion",
      {
        p_reference: reference.trim().toUpperCase(),
        p_code: code.trim(),
        p_action: action,
        p_payload: payload,
      }
    );

    if (error) throw new Error(error.message);

    const result = data as PortalResult | null;

    if (!result?.ok) {
      throw new Error(
        result?.message || "Unable to access vacancy."
      );
    }

    return result;
  };

  const loadVacancy = async () => {
    const result = await manageRequest("view");

    setRecord(result);
    setForm(readCareer(result.job));
  };

  const accessVacancy = async (event: React.FormEvent) => {
    event.preventDefault();

    setBusy(true);
    setError("");
    setNotice("");
    setRecord(null);

    try {
      await loadVacancy();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const updateVacancy = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!record) return;

    if (!hasApplicationMethod()) {
      setError("Provide at least one application method.");
      return;
    }

    setBusy(true);
    setError("");
    setNotice("");

    try {
      const action = record.closed_at ? "reopen" : "update";

      const result = await manageRequest(
        action,
        careerPayload(form)
      );

      setNotice(
        result.message ||
          "Your changes have been submitted for approval."
      );

      try {
        await loadVacancy();
      } catch {
        setRecord(null);
        setNotice(
          "Your request was submitted. Re-enter your credentials to view its status."
        );
      }
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const closeVacancy = async () => {
    if (
      !window.confirm(
        "Close this vacancy and remove it from public listings?"
      )
    ) {
      return;
    }

    setBusy(true);
    setError("");
    setNotice("");

    try {
      const result = await manageRequest("close");

      setNotice(result.message || "Vacancy closed.");

      try {
        await loadVacancy();
      } catch {
        setRecord(null);
      }
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const copyText = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setNotice("Copied to clipboard.");
    } catch {
      setNotice("Please select and copy the code manually.");
    }
  };

  const downloadReceipt = async () => {
    if (!receipt) return;

    try {
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();

      zip.file(
        "Vacancy-Reference.txt",
        receipt.reference
      );

      zip.file(
        "Management-Code.txt",
        receipt.code
      );

      zip.file(
        "Submission-Receipt.txt",
        [
          "Bauchi State Development Initiative",
          `Vacancy: ${form.title}`,
          `Employer: ${form.employer_name}`,
          `Reference: ${receipt.reference}`,
          "Status: Submitted for review",
        ].join("\n")
      );

      zip.file(
        "Management-Instructions.txt",
        [
          "Keep your management code private.",
          "Visit https://mx2bdi.com/careers/manage-job",
          "Enter your vacancy reference and management code.",
          "Contact BDI on WhatsApp if you lose your code.",
        ].join("\n")
      );

      const blob = await zip.generateAsync({ type: "blob" });

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");

      anchor.href = url;
      anchor.download = `${receipt.reference}.zip`;
      anchor.click();

      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div className="min-h-screen bg-canvas px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      <div className="mx-auto max-w-3xl">

        <Link
          href="/careers"
          className="mb-5 inline-flex items-center gap-2 text-sm text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Careers & Opportunities
        </Link>

        <h1 className="font-serif text-3xl text-primary-dark sm:text-4xl">
          {isSubmit
            ? "Post an opportunity"
            : "Manage your vacancy"}
        </h1>

        <p className="mb-6 mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
          {isSubmit
            ? "Connect your organisation with job seekers across Bauchi, Nigeria and beyond."
            : "Access, update or close your existing opportunity."}
        </p>

        {error && (
          <div role="alert" className="mb-5 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {notice && (
          <div role="status" className="mb-5 rounded-md bg-green-50 p-4 text-sm text-green-800">
            {notice}
          </div>
        )}

        {isSubmit && !receipt && (
          <form onSubmit={submitJob} className="space-y-6">
            <CareerFormFields
              form={form}
              setForm={setForm}
              external
            />

            <section className="space-y-4 rounded-lg border border-gray-200 bg-[#fdfbf6] p-4 sm:p-6">
              <h2 className="font-serif text-xl text-primary-dark">
                Employer verification
              </h2>

              <p className="text-sm text-gray-600">
                These contact details are for BDI verification
                and management code recovery, not public display.
              </p>

              <label className="block text-sm">
                Contact name *

                <input
                  required
                  value={contact.contact_name}
                  onChange={(e) =>
                    setContact({
                      ...contact,
                      contact_name: e.target.value,
                    })
                  }
                  className={`${fieldClass} mt-2`}
                />
              </label>

              <label className="block text-sm">
                Email *

                <input
                  required
                  type="email"
                  value={contact.contact_email}
                  onChange={(e) =>
                    setContact({
                      ...contact,
                      contact_email: e.target.value,
                    })
                  }
                  className={`${fieldClass} mt-2`}
                />
              </label>

              <label className="block text-sm">
                Phone *

                <input
                  required
                  type="tel"
                  value={contact.contact_phone}
                  onChange={(e) =>
                    setContact({
                      ...contact,
                      contact_phone: e.target.value,
                    })
                  }
                  className={`${fieldClass} mt-2`}
                />
              </label>
            </section>

            <button
              disabled={busy}
              type="submit"
              className={`${buttonClass} w-full`}
            >
              {busy ? "Submitting..." : "Submit for approval"}
            </button>
          </form>
        )}

        {receipt && (
          <section className="space-y-5 rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-8">
            <CheckCircle2 className="h-10 w-10 text-primary" />

            <h2 className="font-serif text-2xl text-primary-dark">
              Submission received
            </h2>

            <p className="text-sm text-gray-600">
              Save these credentials securely. You will need
              them to update or close your vacancy.
            </p>

            {[
              {
                label: "Vacancy reference",
                value: receipt.reference,
              },
              {
                label: "Private management code",
                value: receipt.code,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-md border border-gray-200 p-4"
              >
                <p className="text-xs text-gray-500">
                  {item.label}
                </p>

                <div className="mt-2 flex items-center justify-between gap-3">
                  <code className="break-all text-primary-dark">
                    {item.value}
                  </code>

                  <button
                    type="button"
                    aria-label={`Copy ${item.label}`}
                    onClick={() => copyText(item.value)}
                  >
                    <Copy className="h-5 w-5 text-primary" />
                  </button>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={downloadReceipt}
              className={`${buttonClass} w-full`}
            >
              <Download className="h-4 w-4" />
              Download credentials ZIP
            </button>

            <a
              href={whatsappLink(
                `Hello BDI, I have submitted vacancy ${receipt.reference}. Please review my submission.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={`${secondaryClass} w-full`}
            >
              <MessageCircle className="h-4 w-4" />
              Request faster review
            </a>

            <Link
              href="/careers/manage-job"
              className="block text-center text-sm font-semibold text-primary"
            >
              Manage vacancy
            </Link>
          </section>
        )}

        {!isSubmit && !record && (
          <form
            onSubmit={accessVacancy}
            className="space-y-5 rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-6"
          >
            <KeyRound className="h-6 w-6 text-primary" />

            <label className="block text-sm">
              Vacancy reference

              <input
                required
                value={reference}
                onChange={(e) =>
                  setReference(e.target.value)
                }
                className={`${fieldClass} mt-2`}
              />
            </label>

            <label className="block text-sm">
              Management code

              <input
                required
                type="password"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className={`${fieldClass} mt-2`}
              />
            </label>

            <button
              disabled={busy}
              type="submit"
              className={`${buttonClass} w-full`}
            >
              {busy ? "Verifying..." : "Access vacancy"}
            </button>

            <a
              href={whatsappLink(
                `Hello BDI, I need help recovering my vacancy management code. Reference: ${reference.trim() || "Not available"}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-primary"
            >
              <MessageCircle className="h-4 w-4" />
              Lost your code? Contact BDI on WhatsApp
            </a>
          </form>
        )}

        {!isSubmit && record && (
          <div className="space-y-6">
            <section className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-gray-500">
                    {record.reference || reference}
                  </p>

                  <h2 className="mt-1 font-serif text-xl text-primary-dark">
                    {form.title}
                  </h2>
                </div>

                <span className="text-sm font-semibold text-primary">
                  {record.closed_at
                    ? "Closed"
                    : record.pending_action
                    ? "Pending review"
                    : record.is_live
                    ? "Published"
                    : record.status || "Under review"}
                </span>
              </div>

              {record.rejection_reason && (
                <p className="mt-3 text-sm text-red-700">
                  {record.rejection_reason}
                </p>
              )}

              <button
                type="button"
                onClick={() => {
                  setRecord(null);
                  setCode("");
                  setNotice("");
                  setError("");
                  setForm(emptyCareer());
                }}
                className="mt-4 text-sm text-gray-600 underline"
              >
                Exit vacancy management
              </button>
            </section>

            <form
              onSubmit={updateVacancy}
              className="space-y-6"
            >
              <CareerFormFields
                form={form}
                setForm={setForm}
                external
              />

              <button
                type="submit"
                disabled={busy}
                className={`${buttonClass} w-full`}
              >
                {busy
                  ? "Submitting..."
                  : record.closed_at
                  ? "Request reopening"
                  : "Submit changes for approval"}
              </button>
            </form>

            {record.pending_action && (
              <a
                href={whatsappLink(
                  `Hello BDI, please review my vacancy request for ${record.reference || reference}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`${secondaryClass} w-full`}
              >
                <MessageCircle className="h-4 w-4" />
                Request faster review
              </a>
            )}

            {!record.closed_at && (
              <button
                type="button"
                disabled={busy}
                onClick={closeVacancy}
                className="w-full rounded-md border border-red-200 px-4 py-3 text-sm font-semibold text-red-700 disabled:opacity-50"
              >
                Close vacancy
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}