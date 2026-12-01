import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

// One section at a time on the Academic Path step of both assessments (core
// subjects, electives, courses, languages, performance, activities), ending
// in the step's summary card: which is open, and moving between them.

interface SectionFlowOptions<T extends string> {
  /** The sections this child gets, in order. */
  sections: T[];
  /** Whether a section's required answers are in (optional sections: always). */
  isComplete: (id: T) => boolean;
  /** True while the subject lists load: the opening section is chosen after. */
  loading: boolean;
  /** Bumped by each failed Continue. */
  validationAttempt: number;
  /** The section a failed Continue should open, read when the attempt changes. */
  sectionWithError: () => T | null;
}

export function useSectionFlow<T extends string>({ sections, isComplete, loading, validationAttempt, sectionWithError }: SectionFlowOptions<T>) {
  const shouldReduceMotion = useReducedMotion() ?? false;

  // Opens where the user left off: the first section still missing a required
  // answer, or the summary when all are in (coming back to a finished step).
  // Chosen once the subject lists have loaded, so it isn't decided on an
  // empty list.
  const firstOpen = sections.find((id) => !isComplete(id));
  const [chosen, setChosen] = useState<T | null>(() => (loading ? null : firstOpen ?? sections[0]));
  const [onSummary, setOnSummary] = useState(() => !loading && !firstOpen);
  // A section opened from the summary (pencil or panel): its Next goes back to
  // the summary rather than on through the sections after it.
  const [editingFromSummary, setEditingFromSummary] = useState(false);
  useEffect(() => {
    if (chosen !== null || loading) return;
    setChosen(firstOpen ?? sections[0]);
    setOnSummary(!firstOpen);
  }, [chosen, loading, firstOpen, sections]);
  const active: T | null = chosen === null ? null : sections.includes(chosen) ? chosen : sections[0];
  const activeIndex = active ? sections.indexOf(active) : -1;

  // A failed Continue opens the first section with a missing answer.
  useLayoutEffect(() => {
    if (validationAttempt === 0) return;
    const target = sectionWithError();
    if (target) {
      setChosen(target);
      setOnSummary(false);
      setEditingFromSummary(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- keyed on the attempt, not on every answer
  }, [validationAttempt]);

  // Keeps the top of the step's panel and cards in view when a section changes
  // further down the page. The site header is sticky (64px), so "out of view"
  // starts below it.
  const topRef = useRef<HTMLDivElement>(null);
  const keepTopInView = () => {
    const top = topRef.current?.getBoundingClientRect().top;
    if (top !== undefined && top < 80) {
      topRef.current?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth", block: "start" });
    }
  };
  const goTo = (id: T) => {
    if (onSummary) setEditingFromSummary(true);
    setChosen(id);
    setOnSummary(false);
    keepTopInView();
  };
  const showSummary = () => {
    setOnSummary(true);
    setEditingFromSummary(false);
    keepTopInView();
  };
  // Next on a section's last card: the next section, or the summary after the
  // last one or after an edit made from the summary.
  const goNext = () => {
    if (editingFromSummary || activeIndex >= sections.length - 1) showSummary();
    else goTo(sections[activeIndex + 1]);
  };
  const goPrev = activeIndex > 0 ? () => goTo(sections[activeIndex - 1]) : undefined;
  // Back on the summary: the last section, carrying on in order from there.
  const backFromSummary = () => {
    setEditingFromSummary(false);
    setChosen(sections[sections.length - 1]);
    setOnSummary(false);
    keepTopInView();
  };

  return {
    active,
    activeIndex,
    /** True once the sections are chosen and the summary card is the one open. */
    onSummary: active !== null && onSummary,
    /** Every section's required answers are in. */
    allComplete: !firstOpen,
    goTo,
    goNext,
    goPrev,
    showSummary,
    backFromSummary,
    topRef,
  };
}
