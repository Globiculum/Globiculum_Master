import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

// The panel on the left of a step's cards (desktop only): the step's questions
// grouped under headings ("About Your Child", "School Details"…), each with a
// dot showing whether it's answered, and the open one marked. Answered (and
// reachable) items open their card. Every step of both forms uses it (since
// 1 Dec 2026), so they share one layout: this panel on the left, the card on
// the right. Phones get a short "where am I" line instead.

export type StepNavStatus = "completed" | "current" | "upcoming" | "skipped";

export interface StepNavItem {
  key: string;
  label: string;
  status: StepNavStatus;
  /** The heading the item sits under. */
  milestone: string;
  onClick?: () => void;
}

const DOT_STYLE: Record<StepNavStatus, string> = {
  completed: "border-secondary bg-secondary text-secondary-foreground",
  current: "border-violet bg-violet text-violet-foreground shadow-glow-sm",
  upcoming: "border-border bg-card text-transparent",
  skipped: "border-border bg-muted text-muted-foreground",
};
const LABEL_STYLE: Record<StepNavStatus, string> = {
  completed: "text-foreground",
  current: "text-foreground font-semibold",
  upcoming: "text-muted-foreground",
  skipped: "text-muted-foreground/70",
};
const LINE_STYLE: Record<StepNavStatus, string> = {
  completed: "bg-secondary",
  current: "bg-violet",
  upcoming: "bg-border",
  skipped: "bg-border",
};

// The parent form's panel is "regular"; the student form's is narrower with
// smaller dots ("compact").
const SIZE = {
  regular: {
    width: "lg:w-[232px]",
    dot: "h-[18px] w-[18px]",
    check: "h-3 w-3",
    minus: "h-2.5 w-2.5",
    currentDot: "h-1.5 w-1.5",
    row: "pb-3",
    line: "left-[9px] top-6",
    gap: "gap-2.5",
    header: "pb-1 pt-3",
  },
  compact: {
    width: "lg:w-[152px]",
    dot: "h-3.5 w-3.5",
    check: "h-2.5 w-2.5",
    minus: "h-2 w-2",
    currentDot: "h-1 w-1",
    row: "pb-2",
    line: "left-[6px] top-5",
    gap: "gap-2",
    header: "pb-0.5 pt-2.5",
  },
};
type Size = (typeof SIZE)["regular"];

const Row = ({ item, isLast, size }: { item: StepNavItem; isLast: boolean; size: Size }) => {
  const content = (
    <>
      <span
        className={cn(
          "relative z-10 flex shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-200",
          size.dot,
          DOT_STYLE[item.status]
        )}
      >
        {item.status === "completed" && <Check className={size.check} aria-hidden="true" />}
        {item.status === "skipped" && <Minus className={size.minus} aria-hidden="true" />}
        {item.status === "current" && <span className={cn("rounded-full bg-white", size.currentDot)} aria-hidden="true" />}
      </span>
      <span className={cn("block min-w-0 truncate text-[11px]", LABEL_STYLE[item.status])}>{item.label}</span>
    </>
  );
  return (
    <li className={cn("relative last:pb-0", size.row)}>
      {!isLast && <span className={cn("absolute h-full w-0.5", size.line, LINE_STYLE[item.status])} aria-hidden="true" />}
      {item.onClick ? (
        <button
          type="button"
          onClick={item.onClick}
          className={cn(
            "relative z-10 flex w-full items-center rounded-lg p-0.5 text-left transition-colors hover:bg-muted/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            size.gap
          )}
        >
          {content}
        </button>
      ) : (
        <div
          aria-current={item.status === "current" ? "step" : undefined}
          className={cn("relative z-10 flex items-center rounded-lg p-0.5", size.gap, item.status === "current" && "bg-violet/5")}
        >
          {content}
        </div>
      )}
    </li>
  );
};

type Entry = { type: "header"; key: string; label: string } | { type: "item"; item: StepNavItem };

// Groups the items under their headings. A not-yet-reached item only shows
// once its own group is the one being worked on: later groups still show their
// heading (so the road ahead stays visible) but not every question in them.
// showAll lists every item (the Academic step's six sections, which can be
// opened in any order once reachable).
const buildEntries = (items: StepNavItem[], showAll: boolean): Entry[] => {
  const currentMilestone = items.find((i) => i.status === "current")?.milestone;
  const entries: Entry[] = [];
  let lastMilestone: string | null = null;
  for (const item of items) {
    if (item.milestone !== lastMilestone) {
      entries.push({ type: "header", key: `header-${item.milestone}`, label: item.milestone });
      lastMilestone = item.milestone;
    }
    if (showAll || item.status !== "upcoming" || item.milestone === currentMilestone) {
      entries.push({ type: "item", item });
    }
  }
  return entries;
};

const StepNavPanel = ({
  items,
  ariaLabel,
  compact = false,
  showAll = false,
}: {
  items: StepNavItem[];
  ariaLabel: string;
  compact?: boolean;
  showAll?: boolean;
}) => {
  const size = compact ? SIZE.compact : SIZE.regular;
  const entries = buildEntries(items, showAll);
  return (
    <nav aria-label={ariaLabel} className={cn("hidden lg:block lg:shrink-0", size.width)}>
      <div className="lg:sticky lg:top-4">
        <ol>
          {entries.map((entry, i) => {
            if (entry.type === "header") {
              return (
                <li key={entry.key} className={cn("list-none first:pt-0", size.header)}>
                  <span className="text-sm font-bold tracking-wide text-muted-foreground/60">{entry.label}</span>
                </li>
              );
            }
            // The connecting line stops at the last row of each group, so the
            // groups read as separate clusters rather than one chain.
            const next = entries[i + 1];
            return <Row key={entry.item.key} item={entry.item} isLast={!next || next.type === "header"} size={size} />;
          })}
        </ol>
      </div>
    </nav>
  );
};

export default StepNavPanel;
