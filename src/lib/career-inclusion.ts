export const DISABILITY_CATEGORIES = [
  "Physical disabilities",
  "Visual impairments",
  "Hearing impairments",
  "Speech and communication disabilities",
  "Intellectual and developmental disabilities",
  "Neurodivergence",
  "Psychosocial disabilities",
  "Multiple disabilities",
  "All disability types",
] as const;

export type Inclusion = {
  disability_inclusive: boolean;
  disability_categories: string[];
  accessibility_notes: string;
};

export function normalizeInclusion(value: unknown): Inclusion {
  const record =
    value && typeof value === "object"
      ? (value as Record<string, unknown>)
      : {};

  const inclusive = record.disability_inclusive === true;

  let categories = Array.isArray(record.disability_categories)
    ? record.disability_categories.filter(
        (item): item is string =>
          typeof item === "string" &&
          DISABILITY_CATEGORIES.some(
            (category) => category === item
          )
      )
    : [];

  categories = Array.from(new Set(categories));

  if (categories.includes("All disability types")) {
    categories = ["All disability types"];
  }

  return {
    disability_inclusive: inclusive,
    disability_categories: inclusive ? categories : [],
    accessibility_notes:
      inclusive && typeof record.accessibility_notes === "string"
        ? record.accessibility_notes.slice(0, 2000)
        : "",
  };
}