import type { ComponentType } from "react";
import type { LucideIcon } from "lucide-react";
import editIcon from "@/assets/icons-3d/edit.png";
import { GlobiculumChecklistIcon, GlobiculumIconTile, type GlobiculumIconProps } from "@/components/icons";
import FlashcardShell, { type FlashcardShellAccent } from "./FlashcardShell";
import CardNav from "./CardNav";

export type SummaryRowIcon = ComponentType<GlobiculumIconProps> | LucideIcon;

export interface SummaryRow {
  key: string;
  icon: SummaryRowIcon;
  tileColor: "violet" | "teal" | "amber";
  label: string;
  /** Undefined shows "—" and doesn't count as complete. */
  value?: string;
  onEdit: () => void;
}

interface StepSummaryCardProps {
  title: string;
  rows: SummaryRow[];
  accent?: FlashcardShellAccent;
  accentBorder?: boolean;
  /** Reopens the step's last question. */
  onBack: () => void;
  /** Validates the step and moves to the next one. */
  onContinue?: () => void;
  /** The next step's name, for "Continue to …". */
  continueTo?: string;
}

// The card that ends a step: every answer on one row with a pencil to change
// it, then Continue to the next step. Used by the School/Student Profile and
// Academic Path steps of both assessments, so they read the same.
const StepSummaryCard = ({ title, rows, accent, accentBorder, onBack, onContinue, continueTo }: StepSummaryCardProps) => {
  const answeredCount = rows.filter((row) => row.value).length;
  return (
    <FlashcardShell accent={accent} accentBorder={accentBorder}>
      <div className="flex flex-col items-center text-center">
        <div className="mb-3">
          <GlobiculumIconTile tone="teal" size={52}>
            <GlobiculumChecklistIcon size={28} />
          </GlobiculumIconTile>
        </div>
        <h3 className="text-lg font-bold text-foreground">{title}</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {answeredCount} of {rows.length} complete
        </p>
      </div>

      <div className="mt-5 space-y-1.5">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <button
              key={row.key}
              type="button"
              onClick={row.onEdit}
              className="flex w-full items-center gap-3 rounded-xl border border-border bg-muted/30 px-3 py-2.5 text-left transition-colors hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
            >
              {/* Left out on the narrowest phones, where the row is too tight for it. */}
              <span className="shrink-0 max-[359px]:hidden">
                <GlobiculumIconTile tone={row.tileColor} size={36} accent={false}>
                  <Icon size={18} />
                </GlobiculumIconTile>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block break-words text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{row.label}</span>
                <span className="line-clamp-2 break-words text-sm font-medium text-foreground">{row.value ?? "—"}</span>
              </span>
              <img src={editIcon} className="h-3.5 w-3.5 shrink-0 object-contain" alt="" aria-hidden="true" draggable={false} />
            </button>
          );
        })}
      </div>

      <CardNav onBack={onBack} onNext={onContinue} nextTo={continueTo} />
    </FlashcardShell>
  );
};

export default StepSummaryCard;
