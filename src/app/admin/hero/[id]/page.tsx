"use client";

import {
  useState,
  useEffect,
  type FormEvent,
} from "react";

import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, Save, Loader2 } from "lucide-react";

const inputClass =
  "w-full rounded-md border border-gray-300 bg-[#fdfbf6] px-4 py-3 text-sm text-gray-900 outline-none focus:border-primary transition-colors";

const labelClass =
  "mb-2 block text-sm font-medium text-gray-700";

function isValidButtonLink(value: string) {
  if (
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.includes("\\")
  ) {
    return true;
  }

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

export default function EditHeroPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const slideId = params.id;

  const [supabase] = useState(() => createClient());

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    image_url: "",
    button_text: "",
    button_link: "",
    sort_order: 0,
    is_published: false,
  });

  useEffect(() => {
    let cancelled = false;

    const fetchSlide = async () => {
      if (!slideId) {
        setError("No slide ID was provided.");
        setFetching(false);
        return;
      }

      setFetching(true);
      setLoaded(false);
      setError("");

      try {
        const { data, error } = await supabase
          .from("hero_slides")
          .select(
            `
              title,
              subtitle,
              image_url,
              button_text,
              button_link,
              sort_order,
              is_published
            `
          )
          .eq("id", slideId)
          .single();

        if (error) throw error;

        if (!cancelled && data) {
          setForm({
            title: data.title ?? "",
            subtitle: data.subtitle ?? "",
            image_url: data.image_url ?? "",
            button_text: data.button_text ?? "",
            button_link: data.button_link ?? "",
            sort_order: data.sort_order ?? 0,
            is_published: data.is_published ?? false,
          });

          setLoaded(true);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            (err as { message?: string })?.message ||
              "Failed to load slide."
          );
        }
      } finally {
        if (!cancelled) {
          setFetching(false);
        }
      }
    };

    fetchSlide();

    return () => {
      cancelled = true;
    };
  }, [slideId, supabase]);

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setError("");

    if (!loaded || !slideId) return;

    if (!form.title.trim() || !form.image_url.trim()) {
      setError("Please enter the slide title and image URL.");
      return;
    }

    const buttonText = form.button_text.trim();
    const buttonLink = form.button_link.trim();

    if (
      (buttonText && !buttonLink) ||
      (!buttonText && buttonLink)
    ) {
      setError(
        "Enter both button text and button link, or leave both empty."
      );
      return;
    }

    if (buttonLink && !isValidButtonLink(buttonLink)) {
      setError(
        "Enter a valid page path or website URL for the button."
      );
      return;
    }

    if (
      !Number.isInteger(form.sort_order) ||
      form.sort_order < 0
    ) {
      setError("Display order must be a non-negative whole number.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase
        .from("hero_slides")
        .update({
          title: form.title.trim(),
          subtitle: form.subtitle.trim(),
          image_url: form.image_url.trim(),
          button_text: buttonText || null,
          button_link: buttonLink || null,
          sort_order: form.sort_order,
          is_published: form.is_published,
        })
        .eq("id", slideId)
        .select("id")
        .single();

      if (error) throw error;

      router.push("/admin/hero");
      router.refresh();

    } catch (err) {
      setError(
        (err as { message?: string })?.message ||
          "Unable to update hero slide."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl">

      <Link
        href="/admin/hero"
        className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Hero Slides
      </Link>

      <div className="mb-8">

        <h1 className="font-serif text-3xl text-primary-dark sm:text-4xl">
          Edit Hero Slide
        </h1>

        <p className="mt-2 text-sm text-gray-600">
          Update the homepage slide content and display settings.
        </p>

      </div>

      {fetching ? (

        <div className="flex items-center justify-center gap-3 rounded-lg border border-gray-200 bg-[#fdfbf6] py-20 text-sm text-gray-500">

          <Loader2 className="h-5 w-5 animate-spin text-primary" />
          Loading slide...

        </div>

      ) : !loaded ? (

        <div className="rounded-lg border border-red-200 bg-red-50 p-6">

          <p className="text-sm text-red-700">
            {error || "This slide could not be found."}
          </p>

          <Link
            href="/admin/hero"
            className="mt-4 inline-block text-sm font-semibold text-primary hover:underline"
          >
            Return to Hero Slides
          </Link>

        </div>

      ) : (

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {error && (
            <div
              role="alert"
              className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Slide Information */}

          <section className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-8">

            <h2 className="mb-6 text-lg font-semibold text-primary-dark">
              Slide Information
            </h2>

            <div className="space-y-6">

              <div>

                <label htmlFor="title" className={labelClass}>
                  Slide Title *
                </label>

                <input
                  id="title"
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

              <div>

                <label htmlFor="subtitle" className={labelClass}>
                  Subtitle
                </label>

                <textarea
                  id="subtitle"
                  rows={4}
                  value={form.subtitle}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      subtitle: e.target.value,
                    })
                  }
                  className={inputClass}
                />

              </div>

              <div>

                <label htmlFor="image_url" className={labelClass}>
                  Background Image URL *
                </label>

                <input
                  id="image_url"
                  type="url"
                  required
                  value={form.image_url}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      image_url: e.target.value,
                    })
                  }
                  className={inputClass}
                />

                <p className="mt-2 text-xs text-gray-500">
                  Landscape images with a 16:9 aspect ratio are recommended.
                </p>

              </div>

              {form.image_url && (
                <div>

                  <p className={labelClass}>
                    Slide Preview
                  </p>

                  <div className="relative aspect-video max-h-72 overflow-hidden rounded-md border border-gray-200 bg-gray-100">

                    <img
                      src={form.image_url}
                      alt="Hero background preview"
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/10" />

                    <div className="absolute inset-0 flex items-center p-5 sm:p-8">

                      <div className="max-w-md">

                        <h3 className="font-serif text-xl leading-tight text-white sm:text-3xl">
                          {form.title || "Slide Title"}
                        </h3>

                        {form.subtitle && (
                          <p className="mt-3 line-clamp-3 text-xs text-white/80 sm:text-sm">
                            {form.subtitle}
                          </p>
                        )}

                        {form.button_text && (
                          <span className="mt-4 inline-block bg-accent px-4 py-2 text-xs font-semibold text-primary-dark">
                            {form.button_text}
                          </span>
                        )}

                      </div>

                    </div>

                  </div>

                </div>
              )}

            </div>

          </section>

          {/* Action Button */}

          <section className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-8">

            <h2 className="text-lg font-semibold text-primary-dark">
              Action Button
            </h2>

            <p className="mb-6 mt-2 text-sm text-gray-500">
              Optional. Leave both fields empty if this slide does not require a button.
            </p>

            <div className="grid gap-6 sm:grid-cols-2">

              <div>

                <label
                  htmlFor="button_text"
                  className={labelClass}
                >
                  Button Text
                </label>

                <input
                  id="button_text"
                  type="text"
                  value={form.button_text}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      button_text: e.target.value,
                    })
                  }
                  placeholder="e.g., Explore Our Impact"
                  className={inputClass}
                />

              </div>

              <div>

                <label
                  htmlFor="button_link"
                  className={labelClass}
                >
                  Button Link
                </label>

                <input
                  id="button_link"
                  type="text"
                  value={form.button_link}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      button_link: e.target.value,
                    })
                  }
                  placeholder="/impact"
                  className={inputClass}
                />

                <p className="mt-2 text-xs leading-relaxed text-gray-500">
                  Enter an internal page path or a complete external website URL.
                </p>

              </div>

            </div>

            <div className="mt-5 rounded-md bg-[#eaf0e8] p-4">

              <p className="mb-3 text-xs font-semibold text-primary-dark">
                Quick destinations
              </p>

              <div className="flex flex-wrap gap-2">

                {[
                  {
                    label: "Our Impact",
                    href: "/impact",
                    text: "Explore Our Impact",
                  },
                  {
                    label: "Investments",
                    href: "/investments",
                    text: "Explore Investments",
                  },
                  {
                    label: "Projects",
                    href: "/projects",
                    text: "Explore Our Projects",
                  },
                  {
                    label: "Careers",
                    href: "/careers",
                    text: "Explore Opportunities",
                  },
                  {
                    label: "Contact",
                    href: "/contact",
                    text: "Contact BDI",
                  },
                  {
                    label: "About BDI",
                    href: "/about/bdi",
                    text: "About BDI",
                  },
                ].map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        button_text: item.text,
                        button_link: item.href,
                      }))
                    }
                    className="rounded border border-primary/20 bg-[#fdfbf6] px-3 py-2 text-xs font-medium text-primary hover:bg-primary hover:text-white transition-colors"
                  >
                    {item.label}
                  </button>
                ))}

              </div>

            </div>

            {(form.button_text || form.button_link) && (
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    button_text: "",
                    button_link: "",
                  }))
                }
                className="mt-5 text-xs font-semibold text-red-600 hover:underline"
              >
                Remove Action Button
              </button>
            )}

          </section>

          {/* Display Settings */}

          <section className="rounded-lg border border-gray-200 bg-[#fdfbf6] p-5 sm:p-8">

            <h2 className="mb-6 text-lg font-semibold text-primary-dark">
              Display Settings
            </h2>

            <div className="mb-6 max-w-xs">

              <label
                htmlFor="sort_order"
                className={labelClass}
              >
                Display Order
              </label>

              <input
                id="sort_order"
                type="number"
                min={0}
                step={1}
                required
                value={form.sort_order}
                onChange={(e) =>
                  setForm({
                    ...form,
                    sort_order: Number(e.target.value),
                  })
                }
                className={inputClass}
              />

              <p className="mt-2 text-xs text-gray-500">
                Lower numbers appear before higher numbers.
              </p>

            </div>

            <label className="flex cursor-pointer items-start gap-4 rounded-md border border-gray-200 bg-[#eaf0e8] p-5">

              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) =>
                  setForm({
                    ...form,
                    is_published: e.target.checked,
                  })
                }
                className="mt-1 h-5 w-5 shrink-0 accent-primary"
              />

              <div>

                <p className="font-medium text-primary-dark">
                  Publish Slide
                </p>

                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  Keep this checked to display the slide on the homepage.
                  Uncheck it to temporarily remove the slide.
                </p>

              </div>

            </label>

          </section>

          {/* Form Actions */}

          <div className="flex flex-wrap items-center gap-3">

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark disabled:opacity-50"
            >
              <Save className="h-4 w-4" />

              {loading
                ? "Saving Changes..."
                : "Save Changes"}

            </button>

            <Link
              href="/admin/hero"
              className="rounded-md border border-gray-300 px-7 py-3.5 text-sm font-medium text-gray-600 hover:border-primary"
            >
              Cancel
            </Link>

          </div>

        </form>

      )}

    </div>
  );
}