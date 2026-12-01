import { BookOpen, GraduationCap, Languages, Palette, Trophy } from "lucide-react";
import { GlobiculumSuccessIcon } from "@/components/icons";
import { courseLabel, coursesTakenList } from "./highSchoolCourses";
import { foreignLanguageLabel } from "./foreignLanguages";
import { newSchoolLanguageGrade, newSchoolLanguageLabel } from "./newSchoolLanguage";
import type { SummaryRow } from "./StepSummaryCard";
import type { StepNavItem } from "./StepNavPanel";

// The rows of the Academic Path summary card (shared/StepSummaryCard.tsx), for
// both assessments: one row per section the child was asked, each opening that
// section to change it.

export type AcademicSectionId = "core" | "electives" | "courses" | "languages" | "performance" | "activities";

// The Overall Performance question, the same in both forms.
export const OVERALL_PERFORMANCE_OPTIONS = [
  { value: "excelling", label: "Excelling" },
  { value: "above-average", label: "Above Average" },
  { value: "on-track", label: "On Track" },
  { value: "needs-support", label: "Needs Support" },
];

/** The answers the summary reads, named the same in the parent and student forms. */
interface AcademicAnswers {
  academicPath: string[];
  subjectConfidences: Record<string, string>;
  customCourses?: string[];
  coursesTaken?: string;
  selectedLanguages: string[];
  targetLanguage?: string;
  targetGoal: string;
  snapshotGrade: string;
  targetGrade: string;
  foreignLanguageName: string;
  foreignLanguageNameOther: string;
  overallPerformance: string;
  /** Parent only. */
  extracurriculars?: string[];
}

interface AcademicSummaryInput<T extends AcademicSectionId> {
  sections: T[];
  answers: AcademicAnswers;
  /** Listed core subjects, and the ones typed in on "Any other subjects?". */
  coreSubjects: string[];
  customCore: string[];
  electiveSubjects: string[];
  customElectives: string[];
  /** A section with a required answer missing shows "—". */
  isComplete: (id: T) => boolean;
  onEdit: (id: T) => void;
}

const list = (items: string[], none: string) => (items.length > 0 ? items.join(", ") : none);

export function academicSummaryRows<T extends AcademicSectionId>({
  sections,
  answers,
  coreSubjects,
  customCore,
  electiveSubjects,
  customElectives,
  isComplete,
  onEdit,
}: AcademicSummaryInput<T>): SummaryRow[] {
  // A subject counts as taken once it has a level ("not-applicable" = not taken).
  const taken = (subject: string) => {
    const level = answers.subjectConfidences[subject];
    return answers.academicPath.includes(subject) && !!level && level !== "not-applicable";
  };
  const subjects = (listed: string[], typedIn: string[]) => list([...listed, ...typedIn].filter(taken), "None taken");

  const languages = () => {
    const schoolGrade = newSchoolLanguageGrade(answers.targetGoal, answers.snapshotGrade, answers.targetGrade);
    const school = schoolGrade && answers.targetLanguage ? newSchoolLanguageLabel(answers.targetLanguage) : undefined;
    const parts = [
      answers.selectedLanguages.join(", "),
      school ? `New school: ${school}` : "",
      answers.foreignLanguageName ? foreignLanguageLabel(answers.foreignLanguageName, answers.foreignLanguageNameOther) : "",
    ].filter(Boolean);
    return parts.length > 0 ? parts.join(" · ") : "None";
  };

  const courses = () => {
    const names = coursesTakenList(answers.academicPath, answers.customCourses ?? []).map(courseLabel);
    if (names.length > 0) return names.join(", ");
    return answers.coursesTaken === "no" ? "None taken" : undefined;
  };

  const rowFor = (id: T): SummaryRow => {
    const complete = isComplete(id);
    const base = { key: id, onEdit: () => onEdit(id) };
    switch (id as AcademicSectionId) {
      case "core":
        return { ...base, icon: BookOpen, tileColor: "teal", label: "Core Subjects", value: complete ? subjects(coreSubjects, customCore) : undefined };
      case "electives":
        return { ...base, icon: Palette, tileColor: "violet", label: "Electives", value: complete ? subjects(electiveSubjects, customElectives) : undefined };
      case "courses":
        return { ...base, icon: GraduationCap, tileColor: "amber", label: "Courses (optional)", value: courses() };
      case "languages":
        return { ...base, icon: Languages, tileColor: "teal", label: "Languages", value: complete ? languages() : undefined };
      case "performance":
        return {
          ...base,
          icon: GlobiculumSuccessIcon,
          tileColor: "violet",
          label: "Overall Performance",
          value: OVERALL_PERFORMANCE_OPTIONS.find((o) => o.value === answers.overallPerformance)?.label,
        };
      case "activities":
        return { ...base, icon: Trophy, tileColor: "amber", label: "Activities (optional)", value: list(answers.extracurriculars ?? [], "None") };
    }
  };

  return sections.map(rowFor);
}

// The step's left panel (shared/StepNavPanel.tsx), the same pattern as the
// School step's: each section under a heading, ticked when answered, the open
// one marked. It replaced the row of section chips on 1 Dec 2026, so a section
// can still be opened from it: any earlier one, or a later one once every
// section before it has its required answers.
const NAV: Record<AcademicSectionId, { milestone: string; label: string }> = {
  core: { milestone: "Subjects", label: "Core subjects" },
  electives: { milestone: "Subjects", label: "Electives" },
  courses: { milestone: "Subjects", label: "High school & AP courses" },
  languages: { milestone: "Languages", label: "Indian & foreign languages" },
  performance: { milestone: "Performance", label: "Overall performance" },
  activities: { milestone: "Activities", label: "Extracurriculars" },
};

interface AcademicNavInput<T extends AcademicSectionId> {
  sections: T[];
  /** From academicSummaryRows, in the same order as sections. */
  rows: SummaryRow[];
  /** The open section (ignored while the summary is open). */
  activeIndex: number;
  onSummary: boolean;
  isComplete: (id: T) => boolean;
  /** Activities count as answered once one is picked; until then they show as not yet reached. */
  extracurriculars?: string[];
  onSelect: (id: T) => void;
}

export function academicNavItems<T extends AcademicSectionId>({
  sections,
  rows,
  activeIndex,
  onSummary,
  isComplete,
  extracurriculars = [],
  onSelect,
}: AcademicNavInput<T>): StepNavItem[] {
  return sections.map((id, i) => {
    const value = rows[i]?.value;
    const answered = id === "activities" ? extracurriculars.length > 0 : !!value;
    const status: StepNavItem["status"] = onSummary
      ? value
        ? "completed"
        : "skipped"
      : i === activeIndex
        ? "current"
        : i < activeIndex
          ? value
            ? "completed"
            : "skipped"
          : answered
            ? "completed"
            : "upcoming";
    const reachable = onSummary || i < activeIndex || sections.slice(0, i).every(isComplete);
    return {
      key: id,
      ...NAV[id as AcademicSectionId],
      status,
      onClick: status !== "current" && reachable ? () => onSelect(id) : undefined,
    };
  });
}
