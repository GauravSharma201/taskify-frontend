import type { ReactNode } from "react";

/* Helpers for the /components gallery page. Not components of the library. */

type Entry = { id: string; name: string; path: string };

export const GROUPS: { title: string; folder: string; entries: Entry[] }[] = [
  {
    title: "Primitives",
    folder: "components/ui",
    entries: [
      { id: "button", name: "Button", path: "components/ui/button.tsx" },
      { id: "input", name: "Input", path: "components/ui/input.tsx" },
      { id: "label", name: "Label", path: "components/ui/label.tsx" },
      { id: "checkbox", name: "Checkbox", path: "components/ui/checkbox.tsx" },
      { id: "field", name: "Field", path: "components/ui/field.tsx" },
      { id: "card", name: "Card", path: "components/ui/card.tsx" },
      { id: "separator", name: "Separator", path: "components/ui/separator.tsx" },
      { id: "avatar", name: "Avatar", path: "components/ui/avatar.tsx" },
    ],
  },
  {
    title: "Composites",
    folder: "components/common",
    entries: [
      { id: "logo", name: "Logo", path: "components/common/logo.tsx" },
      { id: "text-link", name: "TextLink", path: "components/common/text-link.tsx" },
      { id: "password-input", name: "PasswordInput", path: "components/common/password-input.tsx" },
      { id: "user-avatar", name: "UserAvatar", path: "components/common/user-avatar.tsx" },
      { id: "issue-type-icon", name: "IssueTypeIcon", path: "components/common/issue-type-icon.tsx" },
      { id: "task-card", name: "TaskCard", path: "components/common/task-card.tsx" },
      { id: "board-column", name: "BoardColumn", path: "components/common/board-column.tsx" },
      { id: "feature-card", name: "FeatureCard", path: "components/common/feature-card.tsx" },
      { id: "icon-badge", name: "IconBadge", path: "components/common/icon-badge.tsx" },
      {
        id: "password-strength-meter",
        name: "PasswordStrengthMeter",
        path: "components/common/password-strength-meter.tsx",
      },
      { id: "form-text-field", name: "FormTextField", path: "components/common/form-text-field.tsx" },
      { id: "form-password-field", name: "FormPasswordField", path: "components/common/form-text-field.tsx" },
      { id: "form-checkbox", name: "FormCheckbox", path: "components/common/form-checkbox.tsx" },
      { id: "form-error-banner", name: "FormErrorBanner", path: "components/common/form-error-banner.tsx" },
    ],
  },
  {
    title: "Layout",
    folder: "components/layout",
    entries: [{ id: "auth-layout", name: "AuthLayout", path: "components/layout/auth-layout.tsx" }],
  },
];

const ENTRIES = Object.fromEntries(GROUPS.flatMap((g) => g.entries).map((e) => [e.id, e]));

export const SAMPLE_PEOPLE = ["Grace Song", "Amir Khan", "Rosa Medina", "Priya Nair", "Tom Ellis"];

/** One component's section: name, path, summary, then its demos. `id` must be in GROUPS. */
export function Showcase({ id, summary, children }: { id: string; summary: string; children: ReactNode }) {
  const { name, path } = ENTRIES[id];
  return (
    <section id={id} className="flex scroll-mt-8 flex-col gap-4">
      <header className="flex flex-col gap-1">
        <h3 className="text-heading-3">{name}</h3>
        <code className="text-caption font-mono text-ink-muted">{path}</code>
        <p className="text-body text-ink-muted">{summary}</p>
      </header>
      <div className="flex flex-col gap-6 rounded-xl border border-border bg-surface p-6">{children}</div>
    </section>
  );
}

/** A labelled row of examples inside a Showcase. */
export function Demo({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-overline uppercase text-ink-muted">{label}</p>
      <div className={className ?? "flex flex-wrap items-center gap-3"}>{children}</div>
    </div>
  );
}

export function GroupHeading({ title, folder }: { title: string; folder: string }) {
  return (
    <div className="-mb-6 flex items-baseline gap-3 border-b border-border pb-2">
      <h2 className="text-heading-1">{title}</h2>
      <code className="text-caption font-mono text-ink-muted">{folder}/</code>
    </div>
  );
}
