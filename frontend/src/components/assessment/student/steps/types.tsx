import type { AssessmentFormData } from "../../shared/types";
import type { SubjectProgress } from "../../shared/formProgress";

// Shared prop contract for every Student assessment step component.
export interface StudentStepProps {
  formData: AssessmentFormData;
  setField: <K extends keyof AssessmentFormData>(field: K, value: AssessmentFormData[K]) => void;
  toggleArrayField: (field: keyof AssessmentFormData, value: string) => void;
  setRecordField: (field: "languageProficiencies" | "subjectConfidences", key: string, value: string) => void;
  errors: Record<string, string>;
  /** Bumped on each Continue click that fails validation. */
  validationAttempt?: number;
  /** Academic step only: reports whether every subject card it shows has an answer. */
  onSubjectsCompleteChange?: (complete: boolean) => void;
  /** Academic step only: subject cards answered, for the progress card. */
  onSubjectsProgressChange?: (progress: SubjectProgress) => void;
  /** Validates the step, then goes to the next one: Continue on the step's
   * summary or last card. */
  onContinue?: () => void;
  /** The step before, for Back on the step's first card (none on the first step). */
  onPrevStep?: () => void;
  /** The neighbouring steps' names: "Back to …" and "Continue to …". */
  prevStepName?: string;
  nextStepName?: string;
}
