import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import backIcon from "@/assets/icons-3d/back.png";

interface CardNavProps {
  /** Omitted on the first question of the form. */
  onBack?: () => void;
  /** Set when Back leaves the step: "Back to School Profile". */
  backTo?: string;
  /** Omitted when the card has no way forward of its own. */
  onNext?: () => void;
  nextLabel?: string;
  /** Set when Next leaves the step: "Continue to Academic Path" (replaces nextLabel). */
  nextTo?: string;
  /** True until a required answer is in. */
  nextDisabled?: boolean;
  className?: string;
}

// Names the step a button leads to. Phones show only "Back" / "Continue" (the
// full text would not fit beside the other button); screen readers always
// hear the full text.
const Destination = ({ to }: { to: string }) => <span className="sr-only sm:not-sr-only">&nbsp;to {to}</span>;

// The Back / Next row at the bottom of every question card in both
// assessments, always in the same place: Back on the left, Next on the right.
// It is the only navigation in the forms (the page-level Previous / Continue
// bar was removed on 30 Nov 2026 because it repeated these buttons): it moves
// between the questions of a step, and on a step's first card or summary it
// moves to the step before or after, naming it. On the narrowest phones the
// two buttons don't fit side by side in a card, so Next wraps below, still on
// the right.
const CardNav = ({ onBack, backTo, onNext, nextLabel = "Next", nextTo, nextDisabled = false, className }: CardNavProps) => (
  <div className={cn("relative mt-6 flex flex-wrap items-center justify-between gap-x-2 gap-y-2 border-t border-border/60 pt-4 sm:gap-x-3", className)}>
    {onBack ? (
      <button
        type="button"
        onClick={onBack}
        className="-ml-1 inline-flex items-center gap-1.5 rounded-full px-2 py-2 text-sm font-medium sm:ml-0 sm:px-3 text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <img src={backIcon} className="h-3.5 w-3.5 object-contain" alt="" aria-hidden="true" draggable={false} />
        <span>
          Back
          {backTo && <Destination to={backTo} />}
        </span>
      </button>
    ) : (
      <span aria-hidden="true" />
    )}
    {onNext ? (
      <button
        type="button"
        onClick={onNext}
        disabled={nextDisabled}
        className="group ml-auto inline-flex items-center gap-2 rounded-full bg-secondary py-2.5 pl-5 pr-2 text-sm font-semibold text-secondary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-secondary/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
      >
        {nextTo ? (
          <span>
            Continue
            <Destination to={nextTo} />
          </span>
        ) : (
          nextLabel
        )}
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition-transform duration-200 group-hover:translate-x-0.5">
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </button>
    ) : (
      <span aria-hidden="true" />
    )}
  </div>
);

export default CardNav;
