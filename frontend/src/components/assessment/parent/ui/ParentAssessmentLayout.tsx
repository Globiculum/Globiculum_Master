import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { percentAnswered } from "../../shared/formProgress";
import type { AssessmentStepperStep as StepperStep } from "../../shared/AssessmentStepper";
import backIcon from "@/assets/icons-3d/back.png";

// Parent-only chrome, forked from the shared AssessmentHeader/
// AssessmentStepper/ProgressSidebar/AssessmentContainer/AssessmentBackground
// — mirrors student/ui/AssessmentLayout.tsx exactly (same "Your Progress"
// removal, same compact stepper, same A4-style canvas) so Parent and
// Student read as one product. The shared chrome files themselves stay
// untouched — nothing else references this file.

const SubtlePageGlow = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <div className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-mint/10 blur-3xl" />
    <div className="absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full bg-violet/10 blur-3xl" />
  </div>
);

// Short labels for the compact stepper — presentational only, keyed off
// ParentAssessment.tsx's own STEPPER_STEPS ids (not modified here).
const SHORT_STEP_LABELS: Record<string, string> = {
  "school-profile": "School",
  "academic-path": "Academic",
  "learning-profile": "Learning",
  support: "Support",
  review: "Review",
};

const ChangePersonaLink = ({ onClick }: { onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
  >
    <img src={backIcon} className="h-3.5 w-3.5 object-contain" alt="" aria-hidden="true" draggable={false} />
    Change persona
  </button>
);

const RetakeBar = ({ onSkipToReview }: { onSkipToReview: () => void }) => (
  <div className="mb-4 flex items-center justify-between rounded-xl border border-secondary/25 bg-secondary/5 px-4 py-2.5">
    <div className="flex items-center gap-2 text-sm">
      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-secondary-foreground">↺</span>
      <span className="text-muted-foreground">
        <span className="font-semibold text-foreground">Retake mode</span> — your previous answers are pre-filled. Edit what you need, then regenerate.
      </span>
    </div>
    <button
      type="button"
      onClick={onSkipToReview}
      className="ml-4 shrink-0 text-sm font-semibold text-secondary transition-colors hover:text-secondary/80"
    >
      Back to Review →
    </button>
  </div>
);

const ParentAssessmentHeader = ({
  onChangePersona,
  showChangePersona,
  title,
  subtitle,
}: {
  onChangePersona: () => void;
  showChangePersona: boolean;
  title: string;
  subtitle: string;
}) => (
  <div className="min-w-0 flex-1">
    {showChangePersona ? <ChangePersonaLink onClick={onChangePersona} /> : <span />}
    <motion.h1
      key={title}
      className="text-h2 mt-3 text-foreground"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      {title}
    </motion.h1>
    <p className="font-body mt-1.5 text-body text-muted-foreground">{subtitle}</p>
  </div>
);

// The answers are saved to this tab as they're given; "Saved" shows briefly
// beside "Your Process" (it used to sit in the page's bottom bar, removed on
// 30 Nov 2026).
const SaveIndicator = ({ status }: { status: "idle" | "saving" | "saved" }) => (
  <span
    role="status"
    aria-live="polite"
    className={cn(
      "inline-flex items-center gap-1 text-[11px] font-medium normal-case tracking-normal text-muted-foreground transition-opacity duration-300",
      status === "idle" ? "opacity-0" : "opacity-100"
    )}
  >
    {status === "saving" && (
      <>
        <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
        Saving…
      </>
    )}
    {status === "saved" && (
      <>
        <Check className="h-3 w-3 text-secondary" aria-hidden="true" />
        Saved
      </>
    )}
  </span>
);

// "Your Process" — a bordered card of its own, sitting beside the header,
// with checkmark nodes joined by dotted connector lines: reached steps
// (current + completed) get a filled teal node, upcoming stays a plain
// outline. Still the only progress indicator in the layout (no separate
// sidebar/donut). The steps before the current one are buttons (since 1 Dec
// 2026): one tap goes back to that step, instead of Back through every card.
// Later steps are reached with the cards' Continue, which checks the answers.
// The percentage and each step's bar fill come from the answers given
// (stepShares, see shared/formProgress.ts), so an empty form reads 0%; the
// Review bar fills once Review is open.
const ParentAssessmentStepper = ({
  steps,
  currentIndex,
  stepShares,
  saveStatus = "idle",
  onStepSelect,
}: {
  steps: StepperStep[];
  currentIndex: number;
  stepShares: number[];
  saveStatus?: "idle" | "saving" | "saved";
  onStepSelect?: (index: number) => void;
}) => {
  const percent = percentAnswered(stepShares);
  const fill = (index: number) => (index < stepShares.length ? stepShares[index] : index <= currentIndex ? 1 : 0);
  return (
    <div className="relative shrink-0 overflow-hidden rounded-2xl border border-secondary/15 bg-card px-5 py-4 shadow-soft sm:w-[320px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full bg-secondary/[0.07] blur-2xl"
      />
      <div className="relative mb-3 flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[1.5px] text-muted-foreground">
          Your Process
          <SaveIndicator status={saveStatus} />
        </p>
        <span className="flex items-baseline gap-0.5 tabular-nums">
          <span className="text-lg font-extrabold leading-none text-secondary">{percent}</span>
          <span className="text-[11px] font-bold text-secondary">%</span>
        </span>
      </div>

      <div className="relative mb-3 flex gap-1" role="progressbar" aria-label="Answers given" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
        {steps.map((step, index) => (
          <div key={step.id} className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-gradient-to-r from-secondary to-mint transition-all duration-500 ease-out"
              style={{ width: `${Math.round(fill(index) * 100)}%` }}
            />
          </div>
        ))}
      </div>

      <ol className="relative -mx-1 flex items-start justify-between" aria-label="Assessment progress">
        {steps.map((step, index) => {
          const isReached = index <= currentIndex;
          const isCurrent = index === currentIndex;
          const content = (
            <>
              <span
                aria-current={isCurrent ? "step" : undefined}
                className={cn(
                  "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition-all duration-200",
                  isCurrent
                    ? "bg-secondary text-secondary-foreground ring-4 ring-secondary/20"
                    : isReached
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-muted text-muted-foreground"
                )}
              >
                {isReached && !isCurrent ? <Check className="h-3 w-3" aria-hidden="true" /> : index + 1}
              </span>
              <span
                className={cn(
                  "text-center text-[10px] leading-tight",
                  isCurrent ? "font-bold text-primary" : isReached ? "font-medium text-secondary group-hover:underline" : "text-muted-foreground"
                )}
              >
                {SHORT_STEP_LABELS[step.id] ?? step.title}
              </span>
            </>
          );
          return (
            <li key={step.id}>
              {onStepSelect && index < currentIndex ? (
                <button
                  type="button"
                  onClick={() => onStepSelect(index)}
                  aria-label={`Back to ${step.title}`}
                  title={`Back to ${step.title}`}
                  className="group flex flex-col items-center gap-1.5 rounded-lg px-1 py-0.5 transition-colors hover:bg-secondary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {content}
                </button>
              ) : (
                <div className="flex flex-col items-center gap-1.5 px-1 py-0.5">{content}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
};

interface ParentAssessmentLayoutProps {
  onChangePersona: () => void;
  showChangePersona?: boolean;
  steps: StepperStep[];
  currentIndex: number;
  /** Share of each question step answered (0-1), Review excluded. */
  stepShares: number[];
  saveStatus?: "idle" | "saving" | "saved";
  /** Opens an earlier step (the stepper's steps before the current one). */
  onStepSelect?: (index: number) => void;
  isLastStep: boolean;
  /** True when the user arrived from the Reports History "Retake" button. */
  isRetake?: boolean;
  /** When set (retake + not on last step), a "Back to Review" shortcut appears. */
  onSkipToReview?: () => void;
  /** Optional notice above the step, e.g. "we kept your answers". */
  banner?: ReactNode;
  children: ReactNode;
}

const ParentAssessmentLayout = ({
  onChangePersona,
  showChangePersona = true,
  steps,
  currentIndex,
  stepShares,
  saveStatus,
  onStepSelect,
  isLastStep,
  isRetake = false,
  onSkipToReview,
  banner,
  children,
}: ParentAssessmentLayoutProps) => (
  <div className="relative">
    <SubtlePageGlow />
    <div className="mx-auto max-w-[1180px] rounded-[20px] border border-border bg-card px-6 py-8 shadow-soft sm:px-10 sm:py-12">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <ParentAssessmentHeader
          onChangePersona={onChangePersona}
          showChangePersona={showChangePersona}
          title={isRetake ? "Update & Retake" : "Parent Assessment"}
          subtitle={
            isRetake
              ? "Your previous answers are pre-filled — change what you need, then regenerate the report."
              : "Answer a few questions to generate your child's personalized curriculum transition report."
          }
        />
        <ParentAssessmentStepper steps={steps} currentIndex={currentIndex} stepShares={stepShares} saveStatus={saveStatus} onStepSelect={onStepSelect} />
      </div>
      {/* Retake banner with "Back to Review" shortcut — only on non-review steps */}
      {isRetake && !isLastStep && onSkipToReview && <RetakeBar onSkipToReview={onSkipToReview} />}
      {banner}
      <AnimatePresence mode="wait">
        <motion.div
          key={steps[currentIndex]?.id}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
      {/* No page-level Previous / Continue bar: each card's own Back / Next
          moves between questions and steps (shared/CardNav.tsx), and the
          Review step has its own action bar. */}
    </div>
  </div>
);

export default ParentAssessmentLayout;
