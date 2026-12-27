"use client";

import {
  normalizeInclusion,
  type Inclusion,
} from "@/lib/career-inclusion";

import { InclusionFields } from "./InclusionFields";

export type CareerForm = Inclusion & {
  title: string;
  employer_name: string;
  employer_website: string;
  department: string;
  description: string;
  requirements_text: string;
  location: string;
  type: string;
  workplace_type: string;
  application_email: string;
  application_phone: string;
  application_url: string;
  application_instructions: string;
  application_deadline: string;
};

export function emptyCareer(): CareerForm {
  return {
    title: "",
    employer_name: "",
    employer_website: "",
    department: "",
    description: "",
    requirements_text: "",
    location: "Bauchi",
    type: "Full-time",
    workplace_type: "On-site",
    application_email: "",
    application_phone: "",
    application_url: "",
    application_instructions: "",
    application_deadline: "",
    disability_inclusive: false,
    disability_categories: [],
    accessibility_notes: "",
  };
}

export function readCareer(value: unknown): CareerForm {
  const job =
    value && typeof value === "object"
      ? (value as Record<string, unknown>)
      : {};

  const text = (key: string) =>
    typeof job[key] === "string" ? String(job[key]) : "";

  return {
    title: text("title"),
    employer_name: text("employer_name"),
    employer_website: text("employer_website"),
    department: text("department"),
    description: text("description"),

    requirements_text: Array.isArray(job.requirements)
      ? job.requirements.join("\n")
      : "",

    location: text("location"),
    type: text("type") || "Full-time",
    workplace_type: text("workplace_type") || "On-site",

    application_email: text("application_email"),
    application_phone: text("application_phone"),
    application_url: text("application_url"),

    application_instructions: text("application_instructions"),

    application_deadline: text("application_deadline").slice(0, 10),

    ...normalizeInclusion(job),
  };
}

export function careerPayload(form: CareerForm) {
  return {
    title: form.title.trim(),

    employer_name: form.employer_name.trim(),

    employer_website: form.employer_website.trim() || null,

    department: form.department.trim() || null,

    description: form.description.trim(),

    requirements: form.requirements_text
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),

    location: form.location.trim(),

    type: form.type,

    workplace_type: form.workplace_type,

    application_email: form.application_email.trim() || null,

    application_phone: form.application_phone.trim() || null,

    application_url: form.application_url.trim() || null,

    application_instructions:
      form.application_instructions.trim() || null,

    application_deadline: form.application_deadline
      ? `${form.application_deadline}T23:59:59.999Z`
      : null,

    ...normalizeInclusion(form),
  };
}

const inputClass =
  "w-full min-w-0 rounded-md border border-gray-200 bg-[#fdfbf6] px-3 py-3 text-sm text-gray-800 outline-none focus:border-primary";

const labelClass =
  "mb-2 block text-sm font-semibold text-primary-dark";

export default function CareerFormFields({
  form,
  setForm,
  external = false,
}: {
  form: CareerForm;
  setForm: (form: CareerForm) => void;
  external?: boolean;
}) {
  const change = (key: keyof CareerForm, value: string) => {
    setForm({
      ...form,
      [key]: value,
    });
  };

  const jobTypes = Array.from(
    new Set([
      "Full-time",
      "Part-time",
      "Contract",
      "Internship",
      "Temporary",
      "Volunteer",
      form.type,
    ])
  ).filter(Boolean);

  const workplaces = Array.from(
    new Set([
      "On-site",
      "Remote",
      "Hybrid",
      form.workplace_type,
    ])
  ).filter(Boolean);

  return (
    <div className="space-y-6">
      {external && (
        <section className="space-y-4 rounded-lg border border-gray-200 bg-[#fdfbf6] p-4 sm:p-6">
          <h2 className="font-serif text-xl text-primary-dark">
            Organisation details
          </h2>

          <label className="block">
            <span className={labelClass}>
              Organisation name *
            </span>

            <input
              required
              value={form.employer_name}
              onChange={(e) =>
                change("employer_name", e.target.value)
              }
              className={inputClass}
            />
          </label>

          <label className="block">
            <span className={labelClass}>
              Organisation website
            </span>

            <input
              type="url"
              placeholder="https://example.com"
              value={form.employer_website}
              onChange={(e) =>
                change("employer_website", e.target.value)
              }
              className={inputClass}
            />
          </label>
        </section>
      )}

      <section className="space-y-5 rounded-lg border border-gray-200 bg-[#fdfbf6] p-4 sm:p-6">
        <h2 className="font-serif text-xl text-primary-dark">
          Vacancy details
        </h2>

        <label className="block">
          <span className={labelClass}>Position title *</span>

          <input
            required
            value={form.title}
            onChange={(e) => change("title", e.target.value)}
            className={inputClass}
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            <span className={labelClass}>Location *</span>

            <input
              required
              value={form.location}
              onChange={(e) =>
                change("location", e.target.value)
              }
              className={inputClass}
            />
          </label>

          <label>
            <span className={labelClass}>Department</span>

            <input
              value={form.department}
              onChange={(e) =>
                change("department", e.target.value)
              }
              className={inputClass}
            />
          </label>

          <label>
            <span className={labelClass}>Employment type</span>

            <select
              value={form.type}
              onChange={(e) => change("type", e.target.value)}
              className={inputClass}
            >
              {jobTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>

          <label>
            <span className={labelClass}>Workplace</span>

            <select
              value={form.workplace_type}
              onChange={(e) =>
                change("workplace_type", e.target.value)
              }
              className={inputClass}
            >
              {workplaces.map((workplace) => (
                <option key={workplace}>{workplace}</option>
              ))}
            </select>
          </label>
        </div>

        <label className="block">
          <span className={labelClass}>Job description *</span>

          <textarea
            required
            rows={6}
            value={form.description}
            onChange={(e) =>
              change("description", e.target.value)
            }
            className={inputClass}
          />
        </label>

        <label className="block">
          <span className={labelClass}>Requirements</span>

          <textarea
            rows={6}
            placeholder="Enter each requirement on a separate line."
            value={form.requirements_text}
            onChange={(e) =>
              change("requirements_text", e.target.value)
            }
            className={inputClass}
          />
        </label>
      </section>

      <InclusionFields
        value={form}
        onChange={(inclusion) =>
          setForm({
            ...form,
            ...inclusion,
          })
        }
      />

      <section className="space-y-5 rounded-lg border border-gray-200 bg-[#fdfbf6] p-4 sm:p-6">
        <h2 className="font-serif text-xl text-primary-dark">
          Application details
        </h2>

        {external && (
          <p className="text-sm text-gray-600">
            Provide at least one public application method.
          </p>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            <span className={labelClass}>
              Application email
            </span>

            <input
              type="email"
              value={form.application_email}
              onChange={(e) =>
                change("application_email", e.target.value)
              }
              className={inputClass}
            />
          </label>

          <label>
            <span className={labelClass}>
              Application phone
            </span>

            <input
              type="tel"
              value={form.application_phone}
              onChange={(e) =>
                change("application_phone", e.target.value)
              }
              className={inputClass}
            />
          </label>
        </div>

        <label className="block">
          <span className={labelClass}>Application link</span>

          <input
            type="url"
            value={form.application_url}
            onChange={(e) =>
              change("application_url", e.target.value)
            }
            placeholder="https://example.com/apply"
            className={inputClass}
          />
        </label>

        <label className="block">
          <span className={labelClass}>
            Application instructions
          </span>

          <textarea
            rows={4}
            value={form.application_instructions}
            onChange={(e) =>
              change("application_instructions", e.target.value)
            }
            className={inputClass}
          />
        </label>

        <label className="block">
          <span className={labelClass}>
            Application deadline
          </span>

          <input
            type="date"
            value={form.application_deadline}
            onChange={(e) =>
              change("application_deadline", e.target.value)
            }
            className={inputClass}
          />
        </label>
      </section>
    </div>
  );
}