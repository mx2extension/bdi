"use client";

import {
  useState,
  useEffect,
  useCallback,
  type FormEvent,
} from "react";

import Link from "next/link";

import {
  Plus,
  Pencil,
  Trash2,
  ArrowUpRight,
  CheckCircle2,
  X,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

// ======================================================
// DATABASE TYPES
// ======================================================

interface InvestmentProposal {
  id: number | string;
  title: string;
  category: string | null;
  summary: string | null;
  location: string | null;
  sort_order: number | null;
  is_published: boolean | null;
}

interface ProposalForm {
  title: string;
  category: string;
  summary: string;
  location: string;
  sort_order: string;
  is_published: boolean;
}

// ======================================================
// FORM CONFIGURATION
// ======================================================

const initialFormState: ProposalForm = {
  title: "",
  category: "Agriculture",
  summary: "",
  location: "Bauchi State, Nigeria",
  sort_order: "0",
  is_published: false,
};

const categories = [
  "Agriculture",
  "Energy",
  "Tourism",
  "Infrastructure",
  "Mining",
  "Manufacturing",
  "Healthcare",
  "ICT",
  "Education",
  "Other",
];

const inputClass =
  "w-full border border-gray-300 bg-[#fdfbf6] px-4 py-3 text-sm text-gray-900 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10";

const labelClass =
  "mb-2 block text-sm font-semibold text-gray-700";

// ======================================================
// ADMIN INVESTMENT MAP
// ======================================================

export default function AdminInvestmentMap() {
  const [supabase] = useState(() => createClient());

  const [items, setItems] =
    useState<InvestmentProposal[]>([]);

  const [loading, setLoading] = useState(true);

  const [submitting, setSubmitting] =
    useState(false);

  const [busyId, setBusyId] =
    useState<number | string | null>(null);

  const [showForm, setShowForm] =
    useState(false);

  const [editingId, setEditingId] =
    useState<number | string | null>(null);

  const [formData, setFormData] =
    useState<ProposalForm>(initialFormState);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // ====================================================
  // FETCH TEXT-ONLY PROPOSAL RECORDS
  // ====================================================

  const fetchItems = useCallback(async () => {
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from("investment_opportunities")
        .select(
          "id, title, category, summary, location, sort_order, is_published"
        )
        .order("sort_order", {
          ascending: true,
        })
        .order("id", {
          ascending: false,
        });

      if (error) {
        setError(error.message);
        return;
      }

      setItems(data || []);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load investment proposals."
      );
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    void fetchItems();
  }, [fetchItems]);

  // Move to the form when creating or editing a proposal.

  useEffect(() => {
    if (showForm) {
      document
        .getElementById("investment-proposal-form")
        ?.scrollIntoView({
          behavior: "auto",
          block: "start",
        });
    }
  }, [showForm, editingId]);

  // ====================================================
  // FORM CONTROLS
  // ====================================================

  function resetForm() {
    setFormData(initialFormState);
    setEditingId(null);
    setShowForm(false);
  }

  function openNewForm() {
    setError("");
    setNotice("");
    setFormData(initialFormState);
    setEditingId(null);
    setShowForm(true);
  }

  function handleEdit(item: InvestmentProposal) {
    setError("");
    setNotice("");

    setFormData({
      title: item.title || "",
      category: item.category || "Agriculture",
      summary: item.summary || "",
      location: item.location || "",
      sort_order: String(item.sort_order ?? 0),
      is_published: item.is_published === true,
    });

    setEditingId(item.id);
    setShowForm(true);
  }

  // ====================================================
  // SAVE PROPOSAL
  // ====================================================

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setNotice("");

    const title = formData.title.trim();
    const summary = formData.summary.trim();

    const sortOrder = Number(
      formData.sort_order || "0"
    );

    if (!title) {
      setError("A proposal title is required.");
      return;
    }

    if (
      formData.is_published &&
      !summary
    ) {
      setError(
        "Enter the written proposal before publishing."
      );
      return;
    }

    if (
      !Number.isInteger(sortOrder) ||
      sortOrder < -2147483648 ||
      sortOrder > 2147483647
    ) {
      setError("Display order must be a valid integer.");
      return;
    }

    setSubmitting(true);

    const payload = {
      title,

      category:
        formData.category.trim() || null,

      summary:
        summary || null,

      location:
        formData.location.trim() || null,

      sort_order: sortOrder,

      is_published:
        formData.is_published,
    };

    try {
      if (editingId !== null) {

        const { data, error } = await supabase
          .from("investment_opportunities")
          .update(payload)
          .eq("id", editingId)
          .select("id")
          .maybeSingle();

        if (error) {
          setError(error.message);
          return;
        }

        if (!data) {
          setError("The proposal could not be updated.");
          return;
        }

        setNotice("Investment proposal updated.");

      } else {

        const { data, error } = await supabase
          .from("investment_opportunities")
          .insert(payload)
          .select("id")
          .maybeSingle();

        if (error) {
          setError(error.message);
          return;
        }

        if (!data) {
          setError("The proposal could not be created.");
          return;
        }

        setNotice(
          formData.is_published
            ? "Investment proposal published successfully."
            : "Investment proposal saved as a draft."
        );

      }

      resetForm();

      await fetchItems();

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : "Unable to save the proposal."
      );

    } finally {

      setSubmitting(false);

    }
  }

  // ====================================================
  // PUBLISH / UNPUBLISH PROPOSAL
  // ====================================================

  async function togglePublish(
    item: InvestmentProposal
  ) {
    setError("");
    setNotice("");

    const nextStatus =
      item.is_published !== true;

    if (
      nextStatus &&
      !item.summary?.trim()
    ) {
      setError(
        "Add written proposal content before publishing."
      );

      handleEdit(item);

      setError(
        "Add written proposal content before publishing."
      );

      return;
    }

    setBusyId(item.id);

    try {

      const { data, error } = await supabase
        .from("investment_opportunities")
        .update({
          is_published: nextStatus,
        })
        .eq("id", item.id)
        .select("id")
        .maybeSingle();

      if (error) {
        setError(error.message);
        return;
      }

      if (!data) {
        setError("The publication status could not be updated.");
        return;
      }

      setItems((previous) =>
        previous.map((record) =>
          record.id === item.id
            ? {
                ...record,
                is_published: nextStatus,
              }
            : record
        )
      );

      // Keep any open edit form consistent with the table.

      if (editingId === item.id) {
        setFormData((previous) => ({
          ...previous,
          is_published: nextStatus,
        }));
      }

      setNotice(
        nextStatus
          ? "Proposal published."
          : "Proposal unpublished."
      );

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : "Unable to update publication status."
      );

    } finally {

      setBusyId(null);

    }
  }

  // ====================================================
  // DELETE PROPOSAL
  // ====================================================

  async function handleDelete(
    item: InvestmentProposal
  ) {
    const confirmed = window.confirm(
      `Delete "${item.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setError("");
    setNotice("");
    setBusyId(item.id);

    try {

      const { data, error } = await supabase
        .from("investment_opportunities")
        .delete()
        .eq("id", item.id)
        .select("id")
        .maybeSingle();

      if (error) {
        setError(error.message);
        return;
      }

      if (!data) {
        setError("The proposal could not be deleted.");
        return;
      }

      setItems((previous) =>
        previous.filter(
          (record) => record.id !== item.id
        )
      );

      if (editingId === item.id) {
        resetForm();
      }

      setNotice("Investment proposal deleted.");

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete the proposal."
      );

    } finally {

      setBusyId(null);

    }
  }

  // ====================================================
  // PROPOSAL STATISTICS
  // ====================================================

  const publishedCount = items.filter(
    (item) => item.is_published === true
  ).length;

  const draftCount =
    items.length - publishedCount;

  const wordCount = formData.summary.trim()
    ? formData.summary.trim().split(/\s+/).length
    : 0;

  const isBusy =
    submitting || busyId !== null;

  return (
    <div className="space-y-7">

      {/* ================================================
          PAGE HEADING
      ================================================ */}

      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

        <div>

          <h1 className="font-serif text-3xl font-medium text-primary-dark">

            Investment Map

          </h1>

          <p className="mt-2 text-sm text-gray-600">

            Manage written investment proposals and
            the KING&apos;S VIEW research series.

          </p>

        </div>

        <div className="flex flex-wrap items-center gap-3">

          <Link
            href="/investment-map"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-gray-300 px-4 py-3 text-sm font-medium text-primary hover:bg-[#fdfbf6]"
          >

            View public page

            <ArrowUpRight className="h-4 w-4" />

          </Link>

          <button
            type="button"
            disabled={isBusy}
            onClick={
              showForm
                ? resetForm
                : openNewForm
            }
            className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark disabled:opacity-50"
          >

            {showForm ? (
              <X className="h-4 w-4" />
            ) : (
              <Plus className="h-4 w-4" />
            )}

            {showForm
              ? "Close form"
              : "Add proposal"}

          </button>

        </div>

      </div>

      {/* ================================================
          STATUS MESSAGES
      ================================================ */}

      {error && (

        <div
          role="alert"
          className="border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >

          {error}

        </div>

      )}

      {notice && (

        <div
          role="status"
          className="flex items-center gap-3 border border-green-200 bg-green-50 p-4 text-sm text-green-800"
        >

          <CheckCircle2 className="h-5 w-5 shrink-0" />

          {notice}

        </div>

      )}

      {/* ================================================
          PROPOSAL OVERVIEW
      ================================================ */}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

        {[
          {
            label: "Total proposals",
            count: items.length,
          },
          {
            label: "Published",
            count: publishedCount,
          },
          {
            label: "Unpublished",
            count: draftCount,
          },
        ].map((item) => (

          <div
            key={item.label}
            className="border border-gray-200 bg-[#fdfbf6] p-5"
          >

            <p className="text-3xl font-semibold text-primary-dark">

              {item.count}

            </p>

            <p className="mt-2 text-sm text-gray-600">

              {item.label}

            </p>

          </div>

        ))}

      </div>

      {/* ================================================
          CREATE AND EDIT PROPOSAL FORM
      ================================================ */}

      {showForm && (

        <section
          id="investment-proposal-form"
          className="scroll-mt-28 border border-gray-200 bg-[#fdfbf6] p-5 sm:p-8"
        >

          <div className="mb-7 flex items-center justify-between gap-4">

            <h2 className="font-serif text-2xl font-medium text-primary-dark">

              {editingId !== null
                ? "Edit investment proposal"
                : "Create investment proposal"}

            </h2>

            <button
              type="button"
              onClick={resetForm}
              disabled={isBusy}
              aria-label="Close proposal form"
              className="p-2 text-gray-500 hover:text-primary disabled:opacity-50"
            >

              <X className="h-5 w-5" />

            </button>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* Proposal Title */}

            <div>

              <label
                htmlFor="proposal-title"
                className={labelClass}
              >
                Proposal title *
              </label>

              <input
                id="proposal-title"
                type="text"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title: e.target.value,
                  })
                }
                className={inputClass}
                placeholder="Enter the investment proposal title"
              />

            </div>

            {/* Category and Location */}

            <div className="grid gap-5 sm:grid-cols-2">

              <div>

                <label
                  htmlFor="proposal-category"
                  className={labelClass}
                >
                  Investment sector
                </label>

                <select
                  id="proposal-category"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      category: e.target.value,
                    })
                  }
                  className={inputClass}
                >

                  {formData.category &&
                    !categories.includes(
                      formData.category
                    ) && (

                      <option value={formData.category}>

                        {formData.category}

                      </option>

                    )}

                  {categories.map((category) => (

                    <option
                      key={category}
                      value={category}
                    >

                      {category}

                    </option>

                  ))}

                </select>

              </div>

              <div>

                <label
                  htmlFor="proposal-location"
                  className={labelClass}
                >
                  Location
                </label>

                <input
                  id="proposal-location"
                  type="text"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      location: e.target.value,
                    })
                  }
                  className={inputClass}
                  placeholder="Bauchi State, Nigeria"
                />

              </div>

            </div>

            {/* Full Written Proposal */}

            <div>

              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">

                <label
                  htmlFor="proposal-content"
                  className="text-sm font-semibold text-gray-700"
                >

                  Full proposal content

                </label>

                <span className="text-xs text-gray-500">

                  {wordCount} {wordCount === 1 ? "word" : "words"}

                </span>

              </div>

              <p className="mb-3 text-sm leading-relaxed text-gray-500">

                Write the complete information you want
                visitors to read on the website. Paragraphs
                and line breaks will be preserved.

              </p>

              <textarea
                id="proposal-content"
                rows={16}
                value={formData.summary}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    summary: e.target.value,
                  })
                }
                className={`${inputClass} min-h-[350px] resize-y leading-relaxed`}
                placeholder={`Write the full investment proposal here...

Overview

Economic opportunity

Project objectives

Proposed development framework

Potential impact

Conclusion`}
              />

            </div>

            {/* Display Order */}

            <div className="max-w-[200px]">

              <label
                htmlFor="proposal-order"
                className={labelClass}
              >

                Display order

              </label>

              <input
                id="proposal-order"
                type="number"
                step="1"
                value={formData.sort_order}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    sort_order: e.target.value,
                  })
                }
                className={inputClass}
              />

              <p className="mt-2 text-xs text-gray-500">

                Lower numbers appear first.

              </p>

            </div>

            {/* Publication Control */}

            <label className="flex cursor-pointer items-start gap-3 border border-gray-200 bg-[#e8eee7] p-5">

              <input
                type="checkbox"
                checked={formData.is_published}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    is_published: e.target.checked,
                  })
                }
                className="mt-1 h-5 w-5 shrink-0 accent-primary"
              />

              <div>

                <span className="text-sm font-semibold text-primary-dark">

                  Publish investment proposal

                </span>

                <p className="mt-2 text-sm leading-relaxed text-gray-600">

                  Make this proposal available on the
                  public Investment Map. Leave unchecked
                  to save it as a draft.

                </p>

              </div>

            </label>

            {/* Form Actions */}

            <div className="flex flex-wrap items-center gap-3">

              <button
                type="submit"
                disabled={isBusy}
                className="bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark disabled:opacity-50"
              >

                {submitting
                  ? "Saving..."
                  : editingId !== null
                    ? "Update proposal"
                    : formData.is_published
                      ? "Publish proposal"
                      : "Save draft"}

              </button>

              <button
                type="button"
                onClick={resetForm}
                disabled={isBusy}
                className="border border-gray-300 px-6 py-3.5 text-sm font-medium text-gray-600 hover:border-primary hover:text-primary disabled:opacity-50"
              >

                Cancel

              </button>

            </div>

          </form>

        </section>

      )}

      {/* ================================================
          PROPOSAL DIRECTORY
      ================================================ */}

      <section>

        <h2 className="mb-5 font-serif text-2xl font-medium text-primary-dark">

          Investment proposals

        </h2>

        {loading ? (

          <div className="border border-gray-200 bg-[#fdfbf6] p-12 text-center text-sm text-gray-500">

            Loading investment proposals...

          </div>

        ) : items.length === 0 ? (

          <div className="border border-gray-200 bg-[#fdfbf6] p-12 text-center">

            <h3 className="font-serif text-xl text-primary-dark">

              No investment proposals

            </h3>

            <p className="mt-3 text-sm text-gray-600">

              Create your first written investment proposal.

            </p>

            <button
              type="button"
              onClick={openNewForm}
              className="mt-5 text-sm font-semibold text-primary hover:underline"
            >

              Add proposal

            </button>

          </div>

        ) : (

          <div className="overflow-x-auto border border-gray-200 bg-[#fdfbf6]">

            <table className="w-full min-w-[850px] text-left text-sm">

              <thead className="border-b border-gray-200 bg-gray-50">

                <tr>

                  <th className="p-4 font-semibold text-gray-700">
                    Proposal
                  </th>

                  <th className="p-4 font-semibold text-gray-700">
                    Sector
                  </th>

                  <th className="p-4 font-semibold text-gray-700">
                    Location
                  </th>

                  <th className="p-4 font-semibold text-gray-700">
                    Order
                  </th>

                  <th className="p-4 font-semibold text-gray-700">
                    Status
                  </th>

                  <th className="p-4 text-right font-semibold text-gray-700">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y divide-gray-200">

                {items.map((item) => (

                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-gray-50"
                  >

                    <td className="max-w-[300px] p-4">

                      <p className="font-medium leading-snug text-primary-dark">

                        {item.title}

                      </p>

                      <p className="mt-1 text-xs text-gray-500">

                        {item.summary?.trim()
                          ? `${item.summary.trim().split(/\s+/).length} words`
                          : "No written content"}

                      </p>

                    </td>

                    <td className="p-4 text-gray-600">

                      {item.category || "—"}

                    </td>

                    <td className="p-4 text-gray-600">

                      {item.location || "—"}

                    </td>

                    <td className="p-4 text-gray-600">

                      {item.sort_order ?? 0}

                    </td>

                    <td className="p-4">

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          togglePublish(item)
                        }
                        title={
                          item.is_published
                            ? "Unpublish proposal"
                            : "Publish proposal"
                        }
                        className={`whitespace-nowrap px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-50 ${
                          item.is_published
                            ? "bg-green-100 text-green-800 hover:bg-green-200"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >

                        {busyId === item.id
                          ? "Working..."
                          : item.is_published
                            ? "Published"
                            : "Unpublished"}

                      </button>

                    </td>

                    <td className="p-4">

                      <div className="flex items-center justify-end gap-2">

                        {item.is_published && (

                          <Link
                            href={`/investment-map/${encodeURIComponent(
                              String(item.id)
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Read public proposal"
                            aria-label={`Read ${item.title}`}
                            className="p-2 text-gray-500 transition-colors hover:text-primary"
                          >

                            <ArrowUpRight className="h-4 w-4" />

                          </Link>

                        )}

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            handleEdit(item)
                          }
                          title="Edit proposal"
                          aria-label={`Edit ${item.title}`}
                          className="p-2 text-gray-500 transition-colors hover:text-primary disabled:opacity-50"
                        >

                          <Pencil className="h-4 w-4" />

                        </button>

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            handleDelete(item)
                          }
                          title="Delete proposal"
                          aria-label={`Delete ${item.title}`}
                          className="p-2 text-gray-500 transition-colors hover:text-red-600 disabled:opacity-50"
                        >

                          <Trash2 className="h-4 w-4" />

                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </section>

    </div>
  );
}