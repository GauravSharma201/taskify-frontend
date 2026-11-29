import type { Metadata } from "next";

import { TextLink } from "@/components/common/text-link";
import { Separator } from "@/components/ui/separator";

import { GROUPS, GroupHeading, Showcase } from "./gallery";
import { CompositesDisplay } from "./sections/composites-display";
import { CompositesPanels } from "./sections/composites-panels";
import { FormFieldsSection } from "./sections/form-fields";
import { FormOtherSection } from "./sections/form-other";
import { PrimitivesControls } from "./sections/primitives-controls";
import { PrimitivesDisplay } from "./sections/primitives-display";

export const metadata: Metadata = { title: "Components" };

/**
 * Dev-only gallery of every built component, with all variants and states.
 * The registry (docs/component-inventory.md) is the source of truth: when a
 * component is built or extended, add or update its demo in `sections/` in the same change.
 */
export default function ComponentsPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl gap-10 px-6 py-12 lg:px-8">
      <nav aria-label="Components" className="sticky top-12 hidden h-fit w-48 shrink-0 flex-col gap-6 lg:flex">
        {GROUPS.map((g) => (
          <div key={g.title} className="flex flex-col gap-2">
            <p className="text-overline uppercase text-ink-muted">{g.title}</p>
            <ul className="flex flex-col gap-1">
              {g.entries.map((e) => (
                <li key={e.id}>
                  <a href={`#${e.id}`} className="rounded-sm text-body text-ink hover:text-brand-600">
                    {e.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <Separator />
        <TextLink href="/theme" variant="muted" className="text-small">
          Theme tokens →
        </TextLink>
      </nav>

      <main className="flex min-w-0 flex-1 flex-col gap-14">
        <header className="flex flex-col gap-2">
          <h1 className="text-page-title">Components</h1>
          <p className="text-body text-ink-muted">
            Every component built so far, with its variants and states. The registry with variants, “looks like” notes
            and screens is <code className="font-mono text-code">docs/component-inventory.md</code>. Tokens are on{" "}
            <TextLink href="/theme">/theme</TextLink>.
          </p>
        </header>

        <GroupHeading title="Primitives" folder="components/ui" />
        <PrimitivesControls />
        <PrimitivesDisplay />

        <GroupHeading title="Composites" folder="components/common" />
        <CompositesDisplay />
        <CompositesPanels />
        <FormFieldsSection />
        <FormOtherSection />

        <GroupHeading title="Layout" folder="components/layout" />

        <Showcase id="auth-layout" summary="Full-page split screen; too big to preview inline.">
          <p className="text-body text-ink-muted">
            Navy brand panel (40%, min 560px, hidden below lg) + centred form area. Each route&apos;s{" "}
            <code className="font-mono text-code">layout.tsx</code> passes <code className="font-mono text-code">headline</code>,{" "}
            <code className="font-mono text-code">subline</code> and <code className="font-mono text-code">panel</code>: the
            sample board (<code className="font-mono text-code">AuthBoardPreview</code>) on{" "}
            <TextLink href="/login">/login</TextLink>, FeatureCards on <TextLink href="/signup">/signup</TextLink>, the
            password-recovery steps (<code className="font-mono text-code">AuthRecoverySteps</code>) on{" "}
            <TextLink href="/forgot-password">/forgot-password</TextLink> and, with <code className="font-mono text-code">current=3</code>,
            on <TextLink href="/reset-password?token=demo">/reset-password</TextLink>.
          </p>
        </Showcase>
      </main>
    </div>
  );
}
