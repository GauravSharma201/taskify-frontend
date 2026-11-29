import { ChartLine, KeyRound, Link2Off, Lock, MailCheck, ShieldCheck, SquareKanban } from "lucide-react";

import { FeatureCard } from "@/components/common/feature-card";
import { IconBadge } from "@/components/common/icon-badge";
import { PasswordStrengthMeter } from "@/components/common/password-strength-meter";
import { AuthRecoverySteps } from "@/components/layout/auth-layout";

import { Demo, Showcase } from "../gallery";

export function CompositesPanels() {
  return (
    <>
      <Showcase
        id="feature-card"
        summary="Feature highlight or numbered step for brand-900 panels (sign-up, forgot- and reset-password brand panels). Steps take `status`: done, current or none."
      >
        <Demo label="icon + description (sign up)" className="flex max-w-md flex-col gap-4 rounded-lg bg-brand-900 p-4">
          <FeatureCard
            icon={SquareKanban}
            title="Boards and backlogs"
            description="Drag issues across columns and keep the backlog groomed."
          />
          <FeatureCard icon={ChartLine} title="Short description" description="One line." />
        </Demo>
        <Demo label="steps, no status (forgot password: AuthRecoverySteps)" className="max-w-md rounded-lg bg-brand-900 p-4">
          <AuthRecoverySteps />
        </Demo>
        <Demo label="status: done, done, current (reset password: AuthRecoverySteps current=3)" className="max-w-md rounded-lg bg-brand-900 p-4">
          <AuthRecoverySteps current={3} />
        </Demo>
        <Demo label="step + description · plain and current" className="flex max-w-md flex-col gap-3 rounded-lg bg-brand-900 p-4">
          <FeatureCard step={1} title="With a description" description="The marker top-aligns when there are two lines." />
          <FeatureCard step={2} status="current" title="Current, with a description" description="White row, navy marker." />
        </Demo>
      </Showcase>

      <Showcase id="icon-badge" summary="Decorative icon in a light-blue circle above a card title (forgot and reset password).">
        <Demo label="icons in use">
          <IconBadge icon={Lock} />
          <IconBadge icon={MailCheck} />
          <IconBadge icon={KeyRound} />
          <IconBadge icon={ShieldCheck} />
          <IconBadge icon={Link2Off} />
        </Demo>
      </Showcase>

      <Showcase
        id="password-strength-meter"
        summary="Four segments, one per check in newPasswordRule (8+ characters, upper + lower case, number, symbol). Use FormPasswordField `showStrength` in forms."
      >
        <Demo label="score 0 â€“ 4" className="grid max-w-md gap-4">
          {[
            ["0 Â· empty", ""],
            ["1 Â· weak", "Abc"],
            ["2 Â· fair", "Abc1"],
            ["3 Â· good", "Abcdefg1"],
            ["4 Â· strong", "Abcdefg1!"],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-col gap-1">
              <span className="text-small text-ink-muted">
                {label} <code className="font-mono text-code">{value && `"${value}"`}</code>
              </span>
              <PasswordStrengthMeter value={value} />
            </div>
          ))}
        </Demo>
      </Showcase>
    </>
  );
}
