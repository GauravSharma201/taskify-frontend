import Link from "next/link";
import { ArrowRight, KeyRound, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Demo, Showcase } from "../gallery";

export function PrimitivesControls() {
  return (
    <>
      <Showcase id="button" summary="Actions. Wrap a next/link with asChild for navigation that looks like a button.">
        <Demo label="variant">
          <Button>Default</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </Demo>
        <Demo label="size">
          <Button size="xs">xs</Button>
          <Button size="sm">sm Â· 32</Button>
          <Button>default Â· 40</Button>
          <Button size="lg">lg Â· 44</Button>
          <Button variant="link" size="inline">
            inline
          </Button>
        </Demo>
        <Demo label="with icon Â· icon-only">
          <Button>
            <Plus aria-hidden="true" />
            New task
          </Button>
          <Button variant="outline">
            <KeyRound aria-hidden="true" />
            Continue with SSO
          </Button>
          <Button size="icon-sm" variant="ghost" aria-label="Delete">
            <Trash2 aria-hidden="true" />
          </Button>
          <Button size="icon" variant="outline" aria-label="Next">
            <ArrowRight aria-hidden="true" />
          </Button>
        </Demo>
        <Demo label="states">
          <Button disabled>Disabled</Button>
          <Button variant="outline" disabled>
            Disabled
          </Button>
          <Button asChild variant="outline">
            <Link href="/login">asChild â†’ Link</Link>
          </Button>
        </Demo>
      </Showcase>

      <Showcase id="input" summary="Single-line text field. Focus turns the 2px border brand-600.">
        <Demo label="states" className="grid max-w-md gap-3">
          <Input placeholder="Default (placeholder)" aria-label="Default" />
          <Input defaultValue="With a value" aria-label="With value" />
          <Input placeholder="Invalid" aria-invalid aria-label="Invalid" />
          <Input placeholder="Disabled" disabled aria-label="Disabled" />
        </Demo>
      </Showcase>

      <Showcase id="label" summary="Form label. 12px semibold ink-muted; `required` adds the red asterisk.">
        <Demo label="variants">
          <Label>Optional field</Label>
          <Label required>Required field</Label>
        </Demo>
      </Showcase>

      <Showcase id="checkbox" summary='Radix checkbox; with `name` it submits "on" in a form.'>
        <Demo label="states">
          <div className="flex items-center gap-2">
            <Checkbox id="cb-1" />
            <Label htmlFor="cb-1" className="text-body text-ink">
              Unchecked
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="cb-2" defaultChecked />
            <Label htmlFor="cb-2" className="text-body text-ink">
              Checked
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="cb-3" disabled />
            <Label htmlFor="cb-3" className="text-body text-ink">
              Disabled
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="cb-4" aria-invalid />
            <Label htmlFor="cb-4" className="text-body text-ink">
              Invalid
            </Label>
          </div>
        </Demo>
      </Showcase>

      <Showcase id="field" summary="Form layout: label, control, description and error. Use it for every form field.">
        <FieldGroup className="max-w-md gap-5">
          <Field>
            <FieldLabel htmlFor="f-name" required>
              Workspace name
            </FieldLabel>
            <Input id="f-name" placeholder="e.g. Product" />
            <FieldDescription>Shown in the sidebar and in invites.</FieldDescription>
          </Field>
          <Field data-invalid>
            <FieldLabel htmlFor="f-email" required>
              Email
            </FieldLabel>
            <Input id="f-email" defaultValue="grace@" aria-invalid aria-describedby="f-email-error" />
            <FieldError id="f-email-error">Enter a valid email address, like you@company.com.</FieldError>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="f-remember" />
            <FieldLabel htmlFor="f-remember" className="text-body text-ink">
              Horizontal field (checkbox + label)
            </FieldLabel>
          </Field>
          <FieldSeparator>or</FieldSeparator>
        </FieldGroup>
      </Showcase>
    </>
  );
}
