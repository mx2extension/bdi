"use client";

import { Accessibility } from "lucide-react";

import {
  DISABILITY_CATEGORIES,
  normalizeInclusion,
  type Inclusion,
} from "@/lib/career-inclusion";

// ======================================================
// EMPLOYER INCLUSION DECLARATION
// ======================================================

export function InclusionFields({
  value,
  onChange,
}: {
  value: Inclusion;
  onChange: (value: Inclusion) => void;
}) {
  const toggleCategory = (category: string) => {
    let categories = value.disability_categories;

    if (categories.includes(category)) {
      categories = categories.filter(
        (item) => item !== category
      );
    } else if (category === "All disability types") {
      categories = ["All disability types"];
    } else {
      categories = [
        ...categories.filter(
          (item) => item !== "All disability types"
        ),
        category,
      ];
    }

    onChange({
      ...value,
      disability_categories: categories,
    });
  };

  return (
    <fieldset className="space-y-5 rounded-lg border border-gray-200 bg-[#fdfbf6] p-4 sm:p-6">

      {/* SECTION HEADING */}

      <legend className="px-2 font-serif text-xl text-primary-dark">
        Disability inclusion{" "}

        <span className="font-sans text-sm font-normal text-gray-500">
          (If applicable)
        </span>
      </legend>

      {/* OPTIONAL SECTION EXPLANATION */}

      <div className="space-y-2">
        <p className="text-sm leading-relaxed text-gray-600">
          Complete this section only if the advertised
          opportunity actively welcomes applications from
          persons with disabilities.
        </p>

        <p className="text-sm font-medium text-gray-600">
          This section is optional. You may leave it unchecked
          and continue submitting your vacancy.
        </p>
      </div>

      {/* OPTIONAL INCLUSION CHECKBOX */}

      <label className="flex cursor-pointer items-start gap-3 rounded-md border border-gray-200 p-4">
        <input
          type="checkbox"
          checked={value.disability_inclusive}
          onChange={(e) =>
            onChange(
              e.target.checked
                ? {
                    ...value,
                    disability_inclusive: true,
                  }
                : {
                    disability_inclusive: false,
                    disability_categories: [],
                    accessibility_notes: "",
                  }
            )
          }
          className="mt-1 h-5 w-5 shrink-0 accent-primary"
        />

        <span>
          <span className="block font-semibold text-primary-dark">
            This is a disability-inclusive opportunity.
          </span>

          <span className="mt-1 block text-sm leading-relaxed text-gray-600">
            Select this option to declare your organisation's
            commitment to disability-inclusive employment
            and provide information about available
            workplace accommodations.
          </span>
        </span>
      </label>

      {/* SHOW ADDITIONAL FIELDS ONLY WHEN SELECTED */}

      {value.disability_inclusive && (
        <div className="space-y-5">

          {/* DISABILITY CATEGORIES */}

          <div>
            <h3 className="mb-2 text-sm font-semibold text-primary-dark">
              Disabilities your workplace can accommodate
              <span className="ml-1 font-normal text-gray-500">
                (Optional)
              </span>
            </h3>

            <p className="mb-4 text-xs leading-relaxed text-gray-500">
              Select the disability groups for which your
              organisation can provide appropriate support.
              These selections should not be used to exclude
              other qualified applicants.
            </p>

            <div className="grid gap-2 sm:grid-cols-2">
              {DISABILITY_CATEGORIES.map((category) => (
                <label
                  key={category}
                  className="flex cursor-pointer items-start gap-2.5 rounded-md border border-gray-200 p-3 text-sm text-gray-700"
                >
                  <input
                    type="checkbox"
                    checked={value.disability_categories.includes(
                      category
                    )}
                    onChange={() => toggleCategory(category)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
                  />

                  {category}
                </label>
              ))}
            </div>
          </div>

          {/* ACCESSIBILITY DETAILS */}

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-primary-dark">
              Workplace accessibility and accommodations

              <span className="ml-1 font-normal text-gray-500">
                (Optional)
              </span>
            </span>

            <textarea
              rows={4}
              maxLength={2000}
              value={value.accessibility_notes}
              onChange={(e) =>
                onChange({
                  ...value,
                  accessibility_notes: e.target.value,
                })
              }
              placeholder="For example: wheelchair-accessible facilities, assistive technology, flexible working arrangements or sign language support."
              className="w-full rounded-md border border-gray-200 bg-transparent p-3 text-sm outline-none focus:border-primary"
            />

            <span className="mt-1 block text-right text-xs text-gray-500">
              {value.accessibility_notes.length}/2000
            </span>
          </label>

          {/* BADGE INFORMATION */}

          <p className="flex items-start gap-2 rounded-md bg-primary/5 p-3 text-xs leading-relaxed text-primary-dark">
            <Accessibility className="mt-0.5 h-4 w-4 shrink-0" />

            Once approved, this opportunity will display a
            disability-inclusive badge on the BDI careers
            platform.
          </p>

        </div>
      )}
    </fieldset>
  );
}

// ======================================================
// PUBLIC DISABILITY-INCLUSIVE BADGE
// ======================================================

export function InclusionBadge({
  value,
}: {
  value: unknown;
}) {
  const inclusion = normalizeInclusion(value);

  if (!inclusion.disability_inclusive) {
    return null;
  }

  return (
    <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-primary/15 bg-primary/10 px-2.5 py-1.5 text-xs font-semibold text-primary-dark">
      <Accessibility
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      />

      Disability-inclusive
    </span>
  );
}

// ======================================================
// PUBLIC VACANCY INCLUSION DETAILS
// ======================================================

export function InclusionDetails({
  value,
}: {
  value: unknown;
}) {
  const inclusion = normalizeInclusion(value);

  if (!inclusion.disability_inclusive) {
    return null;
  }

  return (
    <section className="space-y-4 rounded-lg border border-primary/20 bg-primary/5 p-5 sm:p-6">

      {/* SECTION HEADING */}

      <div className="flex items-center gap-3">
        <Accessibility
          className="h-6 w-6 shrink-0 text-primary"
          aria-hidden="true"
        />

        <h2 className="font-serif text-xl text-primary-dark">
          Disability inclusion
        </h2>
      </div>

      <p className="text-sm leading-relaxed text-gray-700">
        The employer actively encourages applications from
        persons with disabilities.
      </p>

      {/* DECLARED DISABILITY SUPPORT */}

      {inclusion.disability_categories.length > 0 && (
        <div>
          <h3 className="mb-2 text-sm font-semibold text-primary-dark">
            Declared areas of support
          </h3>

          <ul className="list-disc space-y-1 pl-5 text-sm text-gray-700">
            {inclusion.disability_categories.map((category) => (
              <li key={category}>
                {category}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* WORKPLACE ACCOMMODATIONS */}

      {inclusion.accessibility_notes && (
        <div>
          <h3 className="mb-2 text-sm font-semibold text-primary-dark">
            Workplace accommodations
          </h3>

          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-gray-700">
            {inclusion.accessibility_notes}
          </p>
        </div>
      )}

      {/* EMPLOYER DECLARATION NOTICE */}

      <p className="text-xs leading-relaxed text-gray-600">
        Inclusion information is declared by the employer.
        Applicants are encouraged to contact the employer
        to discuss individual accessibility requirements.
      </p>

    </section>
  );
}