"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { createClient } from "@/lib/supabase/client";

import CareerFormFields, {
  emptyCareer,
  readCareer,
  careerPayload,
} from "./CareerFormFields";

export default function AdminCareerForm({
  careerId,
}: {
  careerId?: string;
}) {
  const router = useRouter();
  const [supabase] = useState(() => createClient());

  const [form, setForm] = useState(() => ({
    ...emptyCareer(),
    employer_name: "Bauchi State Development Initiative",
    employer_website: "https://mx2bdi.com",
  }));

  const [published, setPublished] = useState(false);

  const [publishedAt, setPublishedAt] =
    useState<string | null>(null);

  const [loading, setLoading] = useState(Boolean(careerId));

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [ready, setReady] = useState(!careerId);

  useEffect(() => {
    if (!careerId) return;

    let cancelled = false;

    const fetchCareer = async () => {
      const { data, error } = await supabase
        .from("careers")
        .select("*")
        .eq("id", careerId)
        .eq("job_source", "internal")
        .single();

      if (cancelled) return;

      if (error || !data) {
        setError("Unable to load this BDI vacancy.");
      } else {
        setForm(readCareer(data));
        setPublished(Boolean(data.is_published));
        setPublishedAt(data.published_at || null);
        setReady(true);
      }

      setLoading(false);
    };

    void fetchCareer();

    return () => {
      cancelled = true;
    };
  }, [careerId, supabase]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    setSaving(true);
    setError("");

    const payload = {
      ...careerPayload(form),

      employer_name: "Bauchi State Development Initiative",

      employer_website: "https://mx2bdi.com",

      job_source: "internal",

      is_published: published,

      review_status: published ? "approved" : "draft",

      published_at: published
        ? publishedAt || new Date().toISOString()
        : null,
    };

    try {
      const query = careerId
        ? supabase
            .from("careers")
            .update(payload)
            .eq("id", careerId)
            .eq("job_source", "internal")
        : supabase.from("careers").insert(payload);

      const { error } = await query.select("id").single();

      if (error) throw new Error(error.message);

      router.push("/admin/careers");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save vacancy."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        href="/admin/careers"
        className="mb-6 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Careers
      </Link>

      <h1 className="mb-6 font-serif text-3xl text-primary-dark">
        {careerId ? "Edit vacancy" : "Add new vacancy"}
      </h1>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-md bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {loading && (
        <p className="text-sm text-gray-600">
          Loading vacancy...
        </p>
      )}

      {!loading && ready && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <CareerFormFields
            form={form}
            setForm={setForm}
          />

          <label className="flex items-center gap-3 rounded-lg border border-gray-200 bg-[#fdfbf6] p-5">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) =>
                setPublished(e.target.checked)
              }
              className="h-5 w-5 accent-primary"
            />

            <span className="text-sm font-medium text-primary-dark">
              Publish this vacancy on the website
            </span>
          </label>

          <div className="flex flex-wrap gap-3">
            <button
              disabled={saving}
              type="submit"
              className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : published
                ? "Save and publish"
                : "Save draft"}
            </button>

            <Link
              href="/admin/careers"
              className="rounded-md border border-gray-200 px-6 py-3 text-sm text-gray-600"
            >
              Cancel
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}