import { Check, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type FeatureCardProps = {
  title: string;
  /** Optional second line. Without it the card is a single centred row. */
  description?: string;
  className?: string;
} & (
  | { /** White square tile with this icon (sign-up feature list) */ icon: LucideIcon; step?: never; status?: never }
  | {
      /** Round marker with this number (numbered steps, e.g. password recovery) */
      step: number;
      /** `done`: green tick instead of the number. `current`: white row, navy marker. Omit for a plain step. */
      status?: "done" | "current";
      icon?: never;
    }
);

function Marker({ step, status }: { step: number; status?: "done" | "current" }) {
  if (status === "done") {
    return (
      <span className="grid size-8 shrink-0 place-content-center rounded-full bg-success text-on-brand">
        <Check aria-hidden="true" className="size-4" strokeWidth={3} />
        <span className="sr-only">Done:</span>
      </span>
    );
  }
  return (
    <span
      className={cn(
        "grid size-8 shrink-0 place-content-center rounded-full text-body-strong",
        status === "current" ? "bg-brand-900 text-on-brand" : "bg-surface text-brand-900",
      )}
    >
      {step}
    </span>
  );
}

/** Feature highlight or numbered step for brand-900 panels: marker, then title and optional description. */
export function FeatureCard({ icon: Icon, step, status, title, description, className }: FeatureCardProps) {
  const current = status === "current";
  return (
    <div
      aria-current={current ? "step" : undefined}
      className={cn(
        "flex gap-3 rounded-lg p-4",
        current ? "bg-surface" : "bg-brand-800",
        description ? "items-start" : "items-center",
        className,
      )}
    >
      {Icon ? (
        <span className="grid size-9 shrink-0 place-content-center rounded-md bg-surface text-brand-900">
          <Icon aria-hidden="true" className="size-5" />
        </span>
      ) : (
        <Marker step={step} status={status} />
      )}
      {description ? (
        <div className="flex flex-col gap-0.5">
          <h2 className={cn("text-title-sm", current ? "text-brand-900" : "text-on-brand")}>{title}</h2>
          <p className={cn("text-body", current ? "text-ink-muted" : "text-on-brand-muted")}>{description}</p>
        </div>
      ) : (
        <p className={cn("text-title-sm", current ? "text-brand-900" : "font-medium text-on-brand")}>{title}</p>
      )}
    </div>
  );
}
