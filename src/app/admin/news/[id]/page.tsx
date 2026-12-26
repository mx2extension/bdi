
"use client";

import {
  useState,
  useEffect,
  useMemo,
  useRef,
  type FormEvent,
} from "react";

import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

import {
  ArrowLeft,
  ArrowUpRight,
  Save,
  Loader2,
  FileText,
  ImageIcon,
  Search,
  Settings2,
  AlertCircle,
  Bold,
  Italic,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Link2,
  Star,
  Eye,
} from "lucide-react";

// ======================================================
// PUBLICATION CATEGORIES
// ======================================================

const categories = [
  { value: "economic_development", label: "Economic Development" },
  { value: "investment", label: "Investment" },
  { value: "press_releases", label: "Press Releases" },
  { value: "public_policy", label: "Public Policy" },
  { value: "business_enterprise", label: "Business & Enterprise" },
  { value: "institutional_updates", label: "Institutional Updates" },
  { value: "insights_analysis", label: "Insights & Analysis" },
  { value: "infrastructure", label: "Infrastructure" },
  { value: "innovation_technology", label: "Innovation & Technology" },
  { value: "opportunities", label: "Opportunities" },
];

const initialForm = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  image_url: "",
  image_caption: "",
  image_credit: "",
  category: "institutional_updates",
  author: "BDI Editorial Team",
  tags: "",
  is_featured: false,
  is_sponsored: false,
  sponsor_name: "",
  is_published: false,
  published_at: "",
  seo_title: "",
  seo_description: "",
};

type NewsForm = typeof initialForm;

const inputClass =
  "w-full min-w-0 border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-colors focus:border-primary";

const labelClass =
  "mb-2 block text-xs font-semibold text-gray-700";

const panelClass =
  "min-w-0 border border-gray-200 bg-white p-5 sm:p-7";

// ======================================================
// HELPERS
// ======================================================

function isWebUrl(value: string) {
  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );
  } catch {
    return false;
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function toLagosDateTime(
  value?: string | null
) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Date(
    date.getTime() + 60 * 60 * 1000
  )
    .toISOString()
    .slice(0, 16);
}

function formatDate(
  value?: string | null
) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Lagos",
  }).format(date);
}

// ======================================================
// EDIT PUBLICATION PAGE
// ======================================================

export default function EditNewsPage() {
  const router = useRouter();
  const params = useParams();

  const newsId = params.id as string;

  const supabase = useMemo(
    () => createClient(),
    []
  );

  const contentRef =
    useRef<HTMLTextAreaElement>(null);

  const [form, setForm] =
    useState<NewsForm>(initialForm);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");

  const [loadFailed, setLoadFailed] =
    useState(false);

  const [imageFailed, setImageFailed] =
    useState(false);

  const [originalSlug, setOriginalSlug] =
    useState("");

  const [originalPublished, setOriginalPublished] =
    useState(false);

  const [originalPublishedAt, setOriginalPublishedAt] =
    useState<string | null>(null);

  const [lastUpdated, setLastUpdated] =
    useState<string | null>(null);

  function updateField<K extends keyof NewsForm>(
    key: K,
    value: NewsForm[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  // ====================================================
  // FETCH EXISTING ARTICLE
  // ====================================================

  useEffect(() => {
    if (!newsId) {
      setError("Invalid publication ID.");
      setLoadFailed(true);
      setLoading(false);
      return;
    }

    let active = true;

    async function fetchArticle() {
      setLoading(true);
      setError("");
      setLoadFailed(false);

      try {
        const { data, error } =
          await supabase
            .from("news")
            .select("*")
            .eq("id", newsId)
            .single();

        if (error || !data) {
          throw new Error(
            error?.message ||
            "Publication not found."
          );
        }

        if (!active) return;

        setOriginalSlug(
          data.slug || ""
        );

        setOriginalPublished(
          Boolean(data.is_published)
        );

        setOriginalPublishedAt(
          data.published_at || null
        );

        setLastUpdated(
          data.updated_at || null
        );

        setImageFailed(false);

        setForm({
          title: data.title || "",
          slug: data.slug || "",
          excerpt: data.excerpt || "",
          content: data.content || "",
          image_url: data.image_url || "",
          image_caption: data.image_caption || "",
          image_credit: data.image_credit || "",

          category:
            data.category ||
            "institutional_updates",

          author:
            data.author ||
            "BDI Editorial Team",

          tags: Array.isArray(data.tags)
            ? data.tags.join(", ")
            : "",

          is_featured:
            Boolean(data.is_featured),

          is_sponsored:
            Boolean(data.is_sponsored),

          sponsor_name:
            data.sponsor_name || "",

          is_published:
            Boolean(data.is_published),

          published_at:
            toLagosDateTime(data.published_at),

          seo_title:
            data.seo_title || "",

          seo_description:
            data.seo_description || "",
        });

      } catch (err) {
        if (active) {
          setLoadFailed(true);

          setError(
            err instanceof Error
              ? err.message
              : "Failed to load publication."
          );
        }

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchArticle();

    return () => {
      active = false;
    };

  }, [newsId, supabase]);

  // ====================================================
  // HTML FORMATTING TOOLS
  // ====================================================

  function insertMarkup(
    before: string,
    after = "",
    placeholder = ""
  ) {
    const textarea = contentRef.current;

    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    const selected =
      form.content.slice(start, end) ||
      placeholder;

    const replacement =
      before + selected + after;

    const nextContent =
      form.content.slice(0, start) +
      replacement +
      form.content.slice(end);

    updateField("content", nextContent);

    requestAnimationFrame(() => {
      textarea.focus();

      textarea.setSelectionRange(
        start + before.length,
        start + before.length + selected.length
      );
    });
  }

  function insertLink() {
    const url = window.prompt(
      "Enter the destination URL"
    );

    if (!url) return;

    if (!isWebUrl(url)) {
      setError(
        "Please enter a valid HTTP or HTTPS URL."
      );

      return;
    }

    setError("");

    insertMarkup(
      `<a href="${escapeHtml(url)}">`,
      "</a>",
      "Link text"
    );
  }

  const formattingTools = [
    {
      icon: Bold,
      label: "Bold",
      action: () =>
        insertMarkup(
          "<strong>",
          "</strong>",
          "Bold text"
        ),
    },
    {
      icon: Italic,
      label: "Italic",
      action: () =>
        insertMarkup(
          "<em>",
          "</em>",
          "Italic text"
        ),
    },
    {
      icon: Heading2,
      label: "Heading",
      action: () =>
        insertMarkup(
          "\n<h2>",
          "</h2>\n",
          "Section heading"
        ),
    },
    {
      icon: FileText,
      label: "Paragraph",
      action: () =>
        insertMarkup(
          "\n<p>",
          "</p>\n",
          "Paragraph text"
        ),
    },
    {
      icon: List,
      label: "Bullet list",
      action: () =>
        insertMarkup(
          "\n<ul>\n<li>",
          "</li>\n</ul>\n",
          "List item"
        ),
    },
    {
      icon: ListOrdered,
      label: "Numbered list",
      action: () =>
        insertMarkup(
          "\n<ol>\n<li>",
          "</li>\n</ol>\n",
          "List item"
        ),
    },
    {
      icon: Quote,
      label: "Quotation",
      action: () =>
        insertMarkup(
          "\n<blockquote>",
          "</blockquote>\n",
          "Quotation"
        ),
    },
    {
      icon: Link2,
      label: "Insert link",
      action: insertLink,
    },
  ];

  // ====================================================
  // UPDATE ARTICLE
  // ====================================================

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (saving || loading || loadFailed) {
      return;
    }

    setError("");

    const title = form.title.trim();

    if (!title || !originalSlug) {
      setError(
        "A valid publication headline and existing URL are required."
      );

      return;
    }

    if (
      !categories.some(
        (item) => item.value === form.category
      )
    ) {
      setError(
        "Please select a valid publication category."
      );

      return;
    }

    if (
      form.is_published &&
      !form.content.trim()
    ) {
      setError(
        "Published articles must contain article content."
      );

      return;
    }

    if (
      form.is_sponsored &&
      !form.sponsor_name.trim()
    ) {
      setError(
        "Please identify the sponsoring organisation."
      );

      return;
    }

    if (
      form.image_url.trim() &&
      !isWebUrl(form.image_url.trim())
    ) {
      setError(
        "Please enter a valid image URL."
      );

      return;
    }

    setSaving(true);

    try {
      let publishedAt: string | null = null;

      // Preserve the original publication timestamp
      // unless the publication date was edited.

      if (form.published_at) {
        const date = new Date(
          `${form.published_at}:00+01:00`
        );

        if (Number.isNaN(date.getTime())) {
          throw new Error(
            "Invalid publication date."
          );
        }

        publishedAt =
          originalPublishedAt &&
          form.published_at ===
            toLagosDateTime(originalPublishedAt)
            ? originalPublishedAt
            : date.toISOString();

      } else if (form.is_published) {
        publishedAt =
          originalPublishedAt ||
          new Date().toISOString();

      } else {
        publishedAt =
          originalPublishedAt;
      }

      if (
        form.is_published &&
        publishedAt &&
        new Date(publishedAt).getTime() >
          Date.now()
      ) {
        throw new Error(
          "Future publication scheduling is not enabled. Save this article as a draft instead."
        );
      }

      const tags = Array.from(
        new Set(
          form.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean)
        )
      ).slice(0, 30);

      // Only editable fields are submitted.
      // The original article ID and slug are preserved.

      const payload = {
        title,

        excerpt:
          form.excerpt.trim() || null,

        content:
          form.content.trim() || null,

        image_url:
          form.image_url.trim() || null,

        image_caption:
          form.image_caption.trim() || null,

        image_credit:
          form.image_credit.trim() || null,

        category:
          form.category,

        author:
          form.author.trim() ||
          "BDI Editorial Team",

        tags,

        is_featured:
          form.is_featured &&
          !form.is_sponsored,

        is_sponsored:
          form.is_sponsored,

        sponsor_name:
          form.is_sponsored
            ? form.sponsor_name.trim()
            : null,

        is_published:
          form.is_published,

        published_at:
          publishedAt,

        seo_title:
          form.seo_title.trim() || null,

        seo_description:
          form.seo_description.trim() || null,
      };

      const {
        data,
        error: updateError,
      } = await supabase
        .from("news")
        .update(payload)
        .eq("id", newsId)
        .select("id")
        .single();

      if (updateError || !data) {
        throw new Error(
          updateError?.message ||
          "The publication could not be updated."
        );
      }

      router.push("/admin/news");
      router.refresh();

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update publication."
      );

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    } finally {
      setSaving(false);
    }
  }

  // ====================================================
  // LOADING STATE
  // ====================================================

  if (loading) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">

        <Loader2 className="h-8 w-8 animate-spin text-primary" />

        <p className="text-sm text-gray-500">
          Loading publication...
        </p>

      </div>
    );
  }

  // ====================================================
  // FAILED LOADING STATE
  // ====================================================

  if (loadFailed) {
    return (
      <div className="border border-red-200 bg-white p-8">

        <AlertCircle className="mb-4 h-7 w-7 text-red-600" />

        <h1 className="font-serif text-2xl text-gray-900">
          Unable to load publication
        </h1>

        <p className="mt-3 text-sm text-red-600">
          {error}
        </p>

        <Link
          href="/admin/news"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to publications
        </Link>

      </div>
    );
  }

  return (
    <div className="min-w-0 pb-24 md:pb-8">

      {/* ============================================
          PAGE HEADER
          ============================================ */}

      <div className="mb-8">

        <Link
          href="/admin/news"
          className="mb-5 inline-flex items-center gap-2 text-xs font-medium text-gray-500 hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to publications
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-5">

          <div className="min-w-0">

            <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-primary">
              BDI Editorial Workspace
            </p>

            <h1 className="font-serif text-3xl font-semibold text-gray-900 sm:text-4xl">
              Edit Publication
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              Update editorial content, classification
              and publication settings.
            </p>

            {lastUpdated && (

              <p className="mt-3 text-[11px] text-gray-400">
                Last updated: {formatDate(lastUpdated)}
              </p>

            )}

          </div>

          {originalPublished &&
            originalSlug && (

              <Link
                href={`/media/news/${originalSlug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-gray-200 bg-white px-4 py-3 text-xs font-semibold text-primary"
              >
                <Eye className="h-4 w-4" />

                View Publication

                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

            )}

        </div>

      </div>

      {/* ERROR MESSAGE */}

      {error && (

        <div
          role="alert"
          className="mb-6 flex items-start gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >

          <AlertCircle className="h-5 w-5 shrink-0" />

          <span>{error}</span>

        </div>

      )}

      <form
        onSubmit={handleSubmit}
        className="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]"
      >

        {/* ==========================================
            MAIN EDITOR
            ========================================== */}

        <div className="min-w-0 space-y-6">

          {/* PUBLICATION DETAILS */}

          <section className={panelClass}>

            <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-5">

              <FileText className="h-5 w-5 text-primary" />

              <h2 className="font-serif text-xl font-semibold text-gray-900">
                Publication Details
              </h2>

            </div>

            <div className="space-y-5">

              {/* HEADLINE */}

              <div>

                <label
                  htmlFor="news-title"
                  className={labelClass}
                >
                  Publication headline *
                </label>

                <input
                  id="news-title"
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) =>
                    updateField(
                      "title",
                      e.target.value
                    )
                  }
                  placeholder="Enter the publication headline"
                  className={`${inputClass} font-serif text-xl`}
                />

              </div>

              {/* CATEGORY */}

              <div>

                <label
                  htmlFor="news-category"
                  className={labelClass}
                >
                  Publication category *
                </label>

                <select
                  id="news-category"
                  required
                  value={form.category}
                  onChange={(e) =>
                    updateField(
                      "category",
                      e.target.value
                    )
                  }
                  className={inputClass}
                >

                  {categories.map((category) => (

                    <option
                      key={category.value}
                      value={category.value}
                    >
                      {category.label}
                    </option>

                  ))}

                </select>

                <p className="mt-2 text-[11px] leading-relaxed text-gray-400">
                  Changing this category updates where the
                  article appears within the public news centre.
                </p>

              </div>

              {/* ORIGINAL ARTICLE URL */}

              <div>

                <label
                  htmlFor="news-slug"
                  className={labelClass}
                >
                  Publication URL
                </label>

                <div className="flex min-w-0 flex-col border border-gray-200 bg-gray-50 sm:flex-row sm:items-center">

                  <span className="px-3 py-2 text-[11px] text-gray-400">
                    /media/news/
                  </span>

                  <input
                    id="news-slug"
                    value={originalSlug}
                    readOnly
                    className="min-w-0 flex-1 bg-transparent px-3 py-3 text-xs text-gray-600 outline-none"
                  />

                </div>

                <p className="mt-2 text-[11px] leading-relaxed text-gray-400">
                  The existing URL is preserved to protect
                  previously shared links and search engine
                  indexing.
                </p>

              </div>

              {/* AUTHOR */}

              <div>

                <label
                  htmlFor="news-author"
                  className={labelClass}
                >
                  Author
                </label>

                <input
                  id="news-author"
                  type="text"
                  value={form.author}
                  onChange={(e) =>
                    updateField(
                      "author",
                      e.target.value
                    )
                  }
                  placeholder="BDI Editorial Team"
                  className={inputClass}
                />

              </div>

              {/* EXCERPT */}

              <div>

                <label
                  htmlFor="news-excerpt"
                  className={labelClass}
                >
                  Publication summary
                </label>

                <textarea
                  id="news-excerpt"
                  rows={4}
                  value={form.excerpt}
                  onChange={(e) =>
                    updateField(
                      "excerpt",
                      e.target.value
                    )
                  }
                  placeholder="Write a concise summary of this publication..."
                  className={`${inputClass} resize-y leading-relaxed`}
                />

                <p className="mt-2 text-right text-[11px] text-gray-400">
                  {form.excerpt.length} characters
                </p>

              </div>

              {/* ARTICLE CONTENT */}

              <div>

                <label
                  htmlFor="news-content"
                  className={labelClass}
                >
                  Article content
                </label>

                <div className="overflow-hidden border border-gray-200">

                  <div className="flex flex-wrap items-center gap-1 border-b border-gray-200 bg-gray-50 p-2">

                    {formattingTools.map((tool) => (

                      <button
                        key={tool.label}
                        type="button"
                        title={tool.label}
                        aria-label={tool.label}
                        onClick={tool.action}
                        className="flex h-9 w-9 items-center justify-center text-gray-600 transition-colors hover:bg-gray-200 hover:text-primary"
                      >
                        <tool.icon className="h-4 w-4" />
                      </button>

                    ))}

                    <span className="ml-auto px-2 text-[10px] font-medium text-gray-400">
                      HTML Editor
                    </span>

                  </div>

                  <textarea
                    id="news-content"
                    ref={contentRef}
                    rows={18}
                    value={form.content}
                    onChange={(e) =>
                      updateField(
                        "content",
                        e.target.value
                      )
                    }
                    placeholder="Write your article using HTML formatting..."
                    className="w-full resize-y bg-white p-4 font-mono text-sm leading-relaxed text-gray-800 outline-none"
                  />

                </div>

                <p className="mt-3 text-[11px] leading-relaxed text-gray-500">
                  Use trusted HTML content only. Select
                  text and use the formatting toolbar to
                  insert HTML tags.
                </p>

              </div>

            </div>

          </section>

          {/* ========================================
              FEATURED PHOTOGRAPH
              ======================================== */}

          <section className={panelClass}>

            <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-5">

              <ImageIcon className="h-5 w-5 text-primary" />

              <h2 className="font-serif text-xl font-semibold text-gray-900">
                Featured Photograph
              </h2>

            </div>

            <div className="space-y-5">

              {/* IMAGE PREVIEW */}

              {form.image_url &&
              isWebUrl(form.image_url) &&
              !imageFailed ? (

                <div className="overflow-hidden border border-gray-200 bg-gray-50">

                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={form.image_url}
                    alt={
                      form.image_caption ||
                      form.title ||
                      "Featured image preview"
                    }
                    onError={() =>
                      setImageFailed(true)
                    }
                    className="aspect-video w-full object-cover"
                  />

                </div>

              ) : (

                <div className="flex aspect-[16/7] flex-col items-center justify-center gap-3 border border-dashed border-gray-300 bg-gray-50">

                  <ImageIcon
                    className="h-9 w-9 text-gray-300"
                    strokeWidth={1.4}
                  />

                  <p className="text-xs text-gray-400">

                    {imageFailed
                      ? "Image could not be loaded"
                      : "Featured image preview"}

                  </p>

                </div>

              )}

              {/* IMAGE URL */}

              <div>

                <label
                  htmlFor="news-image"
                  className={labelClass}
                >
                  Image URL
                </label>

                <input
                  id="news-image"
                  type="url"
                  value={form.image_url}
                  onChange={(e) => {
                    setImageFailed(false);

                    updateField(
                      "image_url",
                      e.target.value
                    );
                  }}
                  placeholder="https://res.cloudinary.com/..."
                  className={inputClass}
                />

              </div>

              {/* IMAGE CAPTION */}

              <div>

                <label
                  htmlFor="news-caption"
                  className={labelClass}
                >
                  Photograph caption
                </label>

                <textarea
                  id="news-caption"
                  rows={2}
                  value={form.image_caption}
                  onChange={(e) =>
                    updateField(
                      "image_caption",
                      e.target.value
                    )
                  }
                  placeholder="Describe the photograph and its context"
                  className={inputClass}
                />

              </div>

              {/* IMAGE CREDIT */}

              <div>

                <label
                  htmlFor="news-credit"
                  className={labelClass}
                >
                  Photograph credit
                </label>

                <input
                  id="news-credit"
                  type="text"
                  value={form.image_credit}
                  onChange={(e) =>
                    updateField(
                      "image_credit",
                      e.target.value
                    )
                  }
                  placeholder="Photographer or image source"
                  className={inputClass}
                />

              </div>

            </div>

          </section>

          {/* ========================================
              SEARCH ENGINE OPTIMISATION
              ======================================== */}

          <section className={panelClass}>

            <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-5">

              <Search className="h-5 w-5 text-primary" />

              <h2 className="font-serif text-xl font-semibold text-gray-900">
                Search Engine Optimisation
              </h2>

            </div>

            <div className="space-y-5">

              <div>

                <label
                  htmlFor="seo-title"
                  className={labelClass}
                >
                  SEO title (optional)
                </label>

                <input
                  id="seo-title"
                  type="text"
                  value={form.seo_title}
                  onChange={(e) =>
                    updateField(
                      "seo_title",
                      e.target.value
                    )
                  }
                  placeholder={
                    form.title ||
                    "Defaults to publication headline"
                  }
                  className={inputClass}
                />

                <p className="mt-2 text-right text-[11px] text-gray-400">
                  {form.seo_title.length} characters
                </p>

              </div>

              <div>

                <label
                  htmlFor="seo-description"
                  className={labelClass}
                >
                  SEO description (optional)
                </label>

                <textarea
                  id="seo-description"
                  rows={3}
                  value={form.seo_description}
                  onChange={(e) =>
                    updateField(
                      "seo_description",
                      e.target.value
                    )
                  }
                  placeholder="Defaults to the publication summary"
                  className={inputClass}
                />

                <p className="mt-2 text-right text-[11px] text-gray-400">
                  {form.seo_description.length} characters
                </p>

              </div>

              {/* SEARCH RESULT PREVIEW */}

              <div className="border border-gray-200 bg-gray-50 p-5">

                <p className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-gray-500">
                  Illustrative search preview
                </p>

                <p className="break-all text-xs text-gray-600">
                  mx2bdi.com/media/news/{originalSlug}
                </p>

                <p className="mt-2 break-words text-lg font-medium text-[#1a0dab]">

                  {form.seo_title ||
                    form.title ||
                    "Publication headline"} | BDI

                </p>

                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-gray-600">

                  {form.seo_description ||
                    form.excerpt ||
                    "Your publication description will appear here."}

                </p>

              </div>

            </div>

          </section>

        </div>

        {/* ==========================================
            EDITORIAL SIDEBAR
            ========================================== */}

        <aside className="min-w-0 space-y-6">

          {/* PUBLISHING SETTINGS */}

          <section className={panelClass}>

            <h2 className="mb-5 border-b border-gray-100 pb-4 font-serif text-xl font-semibold text-gray-900">
              Publishing
            </h2>

            <div className="space-y-5">

              {/* CURRENT PUBLICATION STATUS */}

              <div className="flex items-center justify-between gap-3 border border-gray-100 bg-gray-50 p-3">

                <span className="text-[11px] text-gray-500">
                  Current status
                </span>

                <span
                  className={`px-2.5 py-1 text-[10px] font-semibold ${
                    originalPublished
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >

                  {originalPublished
                    ? "Published"
                    : "Draft"}

                </span>

              </div>

              <div>

                <label
                  htmlFor="publication-status"
                  className={labelClass}
                >
                  Publication status
                </label>

                <select
                  id="publication-status"
                  value={
                    form.is_published
                      ? "published"
                      : "draft"
                  }
                  onChange={(e) =>
                    updateField(
                      "is_published",
                      e.target.value === "published"
                    )
                  }
                  className={inputClass}
                >

                  <option value="draft">
                    Unpublished Draft
                  </option>

                  <option value="published">
                    Published
                  </option>

                </select>

              </div>

              <div>

                <label
                  htmlFor="publication-date"
                  className={labelClass}
                >
                  Publication date
                </label>

                <input
                  id="publication-date"
                  type="datetime-local"
                  value={form.published_at}
                  onChange={(e) =>
                    updateField(
                      "published_at",
                      e.target.value
                    )
                  }
                  className={inputClass}
                />

                <p className="mt-2 text-[11px] leading-relaxed text-gray-400">
                  West Africa Time (WAT). The original
                  publication date is retained unless
                  you change it.
                </p>

              </div>

              <button
                type="submit"
                disabled={saving}
                className="flex w-full items-center justify-center gap-2 bg-primary px-4 py-4 text-xs font-semibold text-white transition-colors hover:bg-primary-dark disabled:opacity-50"
              >

                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}

                {saving
                  ? "Saving changes..."
                  : !originalPublished &&
                    form.is_published
                    ? "Publish Article"
                    : "Save Changes"}

              </button>

              <Link
                href="/admin/news"
                className="block border border-gray-200 px-4 py-3 text-center text-xs font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </Link>

            </div>

          </section>

          {/* PUBLICATION SUBJECTS */}

          <section className={panelClass}>

            <h2 className="mb-5 border-b border-gray-100 pb-4 font-serif text-xl font-semibold text-gray-900">
              Publication Subjects
            </h2>

            <label
              htmlFor="news-tags"
              className={labelClass}
            >
              Tags
            </label>

            <textarea
              id="news-tags"
              rows={4}
              value={form.tags}
              onChange={(e) =>
                updateField(
                  "tags",
                  e.target.value
                )
              }
              placeholder="Bauchi, investment, agriculture, development"
              className={inputClass}
            />

            <p className="mt-2 text-[11px] leading-relaxed text-gray-400">
              Separate each subject or keyword with a comma.
            </p>

            {form.tags.trim() && (

              <div className="mt-4 flex flex-wrap gap-2">

                {Array.from(
                  new Set(
                    form.tags
                      .split(",")
                      .map((tag) => tag.trim())
                      .filter(Boolean)
                  )
                )
                  .slice(0, 30)
                  .map((tag) => (

                    <span
                      key={tag}
                      className="bg-[#EAF3EE] px-2.5 py-1.5 text-[10px] font-medium text-primary"
                    >
                      {tag}
                    </span>

                  ))}

              </div>

            )}

          </section>

          {/* EDITORIAL SETTINGS */}

          <section className={panelClass}>

            <div className="mb-5 flex items-center gap-2 border-b border-gray-100 pb-4">

              <Settings2 className="h-4 w-4 text-primary" />

              <h2 className="font-serif text-xl font-semibold text-gray-900">
                Editorial Settings
              </h2>

            </div>

            <div className="space-y-6">

              {/* FEATURED PUBLICATION */}

              <label className="flex cursor-pointer items-start gap-3">

                <input
                  type="checkbox"
                  checked={
                    form.is_featured &&
                    !form.is_sponsored
                  }
                  disabled={form.is_sponsored}
                  onChange={(e) =>
                    updateField(
                      "is_featured",
                      e.target.checked
                    )
                  }
                  className="mt-1 h-4 w-4 shrink-0 accent-primary"
                />

                <div>

                  <span className="flex items-center gap-2 text-xs font-semibold text-gray-800">

                    <Star className="h-3.5 w-3.5 text-[#D4AF37]" />

                    Featured Publication

                  </span>

                  <p className="mt-2 text-[11px] leading-relaxed text-gray-500">
                    Give this publication priority in
                    the main news centre editorial section.
                  </p>

                </div>

              </label>

              {/* SPONSORED CONTENT */}

              <div className="border-t border-gray-100 pt-5">

                <label className="flex cursor-pointer items-start gap-3">

                  <input
                    type="checkbox"
                    checked={form.is_sponsored}
                    onChange={(e) =>
                      setForm((previous) => ({
                        ...previous,

                        is_sponsored:
                          e.target.checked,

                        is_featured:
                          e.target.checked
                            ? false
                            : previous.is_featured,
                      }))
                    }
                    className="mt-1 h-4 w-4 shrink-0 accent-primary"
                  />

                  <div>

                    <span className="text-xs font-semibold text-gray-800">
                      Sponsored Content
                    </span>

                    <p className="mt-2 text-[11px] leading-relaxed text-gray-500">
                      Display a commercial disclosure
                      on this publication.
                    </p>

                  </div>

                </label>

                {form.is_sponsored && (

                  <div className="mt-5 border border-[#D4AF37]/30 bg-[#FAF6E8] p-4">

                    <label
                      htmlFor="sponsor-name"
                      className={labelClass}
                    >
                      Sponsoring organisation *
                    </label>

                    <input
                      id="sponsor-name"
                      type="text"
                      required
                      value={form.sponsor_name}
                      onChange={(e) =>
                        updateField(
                          "sponsor_name",
                          e.target.value
                        )
                      }
                      placeholder="Organisation name"
                      className={inputClass}
                    />

                    <p className="mt-3 text-[11px] leading-relaxed text-gray-600">
                      Sponsored publications are excluded
                      from the main featured editorial
                      position.
                    </p>

                  </div>

                )}

              </div>

            </div>

          </section>

          {/* EDITORIAL GUIDANCE */}

          <section className="bg-[#092E22] p-6 text-white">

            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#F3E5AB]">
              BDI Editorial Standards
            </p>

            <h2 className="mt-3 font-serif text-xl font-semibold">
              Credibility through information.
            </h2>

            <p className="mt-4 text-xs leading-relaxed text-white/75">
              Verify information, acknowledge sources,
              credit photographs and distinguish
              sponsored publications from independent
              editorial content.
            </p>

          </section>

        </aside>

        {/* ==========================================
            MOBILE SAVE BUTTON
            ========================================== */}

        <div className="xl:hidden">

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 bg-primary px-5 py-4 text-sm font-semibold text-white disabled:opacity-50"
          >

            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}

            {saving
              ? "Saving changes..."
              : !originalPublished &&
                form.is_published
                ? "Publish Article"
                : "Save Changes"}

          </button>

        </div>

      </form>

    </div>
  );
}
