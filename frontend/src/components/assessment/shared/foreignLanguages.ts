// The foreign-language question on both language cards (parent and student),
// and its answer as shown on the Academic Path summary.

export const FOREIGN_LANGUAGE_CHIPS = [
  { value: "spanish", label: "Spanish" },
  { value: "french", label: "French" },
];

export const FOREIGN_LEVELS = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

export const foreignLanguageLabel = (name: string, other: string): string =>
  name === "other" ? other || "Other language" : FOREIGN_LANGUAGE_CHIPS.find((f) => f.value === name)?.label ?? name;
