"use client";

import { useState, useEffect, type FormEvent } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";

const inputClass =
  "w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition-colors focus:border-primary";

export default function EditCareerPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const careerId = params.id;

  const [supabase] = useState(() => createClient());

  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);
  const [found, setFound] = useState(false);
  const [error, setError] = useState("");

  const [publishedAt, setPublishedAt] =
    useState<string | null>(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    department: "",
    requirements: [] as string[],
    location: "",
    type: "Full-time",
    workplace_type: "On-site",
    is_published: false,
  });

  useEffect(() => {
    let cancelled = false;

    const fetchCareer = async () => {
      setFetching(true);

      const { data, error } = await supabase
        .from("careers")
        .select(`
          title,
          description,
          department,
          requirements,
          location,
          type,
          workplace_type,
          is_published,
          published_at
        `)
        .eq("id", careerId)
        .eq("job_source", "internal")
        .maybeSingle();

      if (cancelled) return;

      if (error || !data) {
        setError(
          error?.message ||
          "This BDI vacancy could not be found."
        );

        setFound(false);
      } else {
        setForm({
          title: data.title || "",
          description: data.description || "",
          department: data.department || "",

          requirements: Array.isArray(data.requirements)
            ? data.requirements
            : [],

          location: data.location || "",
          type: data.type || "Full-time",
          workplace_type:
            data.workplace_type || "On-site",

          is_published: data.is_published === true,
        });

        setPublishedAt(data.published_at || null);
        setFound(true);
      }

      setFetching(false);
    };

    void fetchCareer();

    return () => {
      cancelled = true;
    };
  }, [careerId, supabase]);

  const addRequirement = () => {
    setForm((prev) => ({
      ...prev,
      requirements: [...prev.requirements, ""],
    }));
  };

  const removeRequirement = (index: number) => {
    setForm((prev) => ({
      ...prev,
      requirements: prev.requirements.filter(
        (_, i) => i !== index
      ),
    }));
  };

  const updateRequirement = (
    index: number,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      requirements: prev.requirements.map(
        (item, i) => (i === index ? value : item)
      ),
    }));
  };

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const { error, data } = await supabase
        .from("careers")
        .update({
          title: form.title.trim(),
          description: form.description.trim(),
          department: form.department.trim() || null,
          location: form.location.trim(),
          type: form.type,
          workplace_type: form.workplace_type,

          requirements: form.requirements
            .map((item) => item.trim())
            .filter(Boolean),

          is_published: form.is_published,

          review_status: form.is_published
            ? "approved"
            : "draft",

          published_at: form.is_published
            ? publishedAt || new Date().toISOString()
            : publishedAt,

          updated_at: new Date().toISOString(),
        })
        .eq("id", careerId)
        .eq("job_source", "internal")
        .select("id")
        .maybeSingle();

      if (error || !data) {
        setError(
          error?.message ||
          "The vacancy could not be updated."
        );

        return;
      }

      router.push("/admin/careers");
      router.refresh();
    } catch {
      setError("Unable to update the vacancy.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="py-20 text-center text-sm text-gray-500">
        Loading vacancy...
      </div>
    );
  }

  if (!found) {
    return (
      <div className="max-w-3xl">
        <Link
          href="/admin/careers"
          className="mb-7 inline-flex items-center gap-2 text-sm text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Careers
        </Link>

        <div className="rounded-md border border-red-200 bg-red-50 p-5 text-sm text-red-700">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      <Link
        href="/admin/careers"
        className="mb-7 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Careers
      </Link>

      <div className="mb-8">
        <h1 className="font-serif text-3xl text-primary-dark">
          Edit BDI Vacancy
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Update the employment information and publication status.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-7 rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-8"
      >
        {error && (
          <div
            role="alert"
            className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Position Title *
          </label>

          <input
            type="text"
            required
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
              })
            }
            className={inputClass}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Department
            </label>

            <input
              type="text"
              value={form.department}
              onChange={(e) =>
                setForm({
                  ...form,
                  department: e.target.value,
                })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Location *
            </label>

            <input
              type="text"
              required
              value={form.location}
              onChange={(e) =>
                setForm({
                  ...form,
                  location: e.target.value,
                })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Employment Type
            </label>

            <input
              type="text"
              required
              value={form.type}
              onChange={(e) =>
                setForm({
                  ...form,
                  type: e.target.value,
                })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Workplace Arrangement
            </label>

            <select
              value={form.workplace_type}
              onChange={(e) =>
                setForm({
                  ...form,
                  workplace_type: e.target.value,
                })
              }
              className={inputClass}
            >
              <option>On-site</option>
              <option>Remote</option>
              <option>Hybrid</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Job Description *
          </label>

          <textarea
            required
            rows={7}
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
            className={inputClass}
          />
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between gap-3">
            <label className="text-sm font-medium text-gray-700">
              Job Requirements
            </label>

            <button
              type="button"
              onClick={addRequirement}
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary"
            >
              <Plus className="h-4 w-4" />
              Add Requirement
            </button>
          </div>

          <div className="space-y-3">
            {form.requirements.map((requirement, index) => (
              <div
                key={index}
                className="flex items-center gap-3"
              >
                <input
                  type="text"
                  value={requirement}
                  onChange={(e) =>
                    updateRequirement(
                      index,
                      e.target.value
                    )
                  }
                  placeholder={`Requirement ${index + 1}`}
                  className={inputClass}
                />

                <button
                  type="button"
                  aria-label={`Remove requirement ${index + 1}`}
                  onClick={() => removeRequirement(index)}
                  className="shrink-0 rounded-md border border-red-100 p-3 text-red-500 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-md bg-[#eeeee5] p-5">
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(e) =>
                setForm({
                  ...form,
                  is_published: e.target.checked,
                })
              }
              className="mt-1 h-5 w-5 accent-primary"
            />

            <span>
              <span className="block text-sm font-semibold text-gray-800">
                Published
              </span>

              <span className="mt-1 block text-xs leading-relaxed text-gray-500">
                Uncheck to remove this vacancy from the public Careers page.
              </span>
            </span>
          </label>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={loading}
            className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-50"
          >
            {loading ? "Saving..." : "Update Vacancy"}
          </button>

          <Link
            href="/admin/careers"
            className="rounded-md border border-gray-300 px-6 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}