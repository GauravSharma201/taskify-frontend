"use client";

import { useEffect, useRef, useState } from "react";
import { MailCheck } from "lucide-react";
import { useMutation } from "@tanstack/react-query";

import { IconBadge } from "@/components/common/icon-badge";
import { TextLink } from "@/components/common/text-link";
import { Button } from "@/components/ui/button";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toApiError } from "@/lib/api/errors";
import { resendEmailVerifLink } from "@/lib/api/endpoints/auth";

// Per-email key so switching accounts doesn't share a cooldown
const cooldownKey = (email: string) =>
  `taskify_resend_cooldown_until_${email.toLowerCase()}`;

function getStoredCooldown(email: string): number {
  try {
    const until = localStorage.getItem(cooldownKey(email));
    if (!until) return 0;
    const remaining = Math.ceil((Number(until) - Date.now()) / 1000);
    return remaining > 0 ? remaining : 0;
  } catch {
    return 0; // localStorage blocked in private/incognito mode — degrade gracefully
  }
}

function storeCooldown(email: string, seconds: number) {
  try {
    localStorage.setItem(cooldownKey(email), String(Date.now() + seconds * 1000));
  } catch {}
}

export function EmailSentView({ email }: { email: string }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Focus heading on mount so screen readers announce the content change
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const resendMutation = useMutation({ mutationFn: resendEmailVerifLink });
  const [cooldown, setCooldown] = useState(() => getStoredCooldown(email));
  const [resendError, setResendError] = useState<string | null>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = setInterval(() => setCooldown((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [cooldown]);

  async function handleResendClick() {
    setResendError(null);
    try {
      await resendMutation.mutateAsync({ email: email.toLowerCase() });
      storeCooldown(email, 60);
      setCooldown(60);
    } catch (error) {
      setResendError(toApiError(error).message);
    }
  }

  return (
    <>
      <CardHeader className="justify-items-center gap-1 px-0 text-center">
        <IconBadge icon={MailCheck} className="mb-3" />
        <CardTitle>
          <h1 ref={headingRef} tabIndex={-1} className="text-heading-1 outline-none">
            Check your email
          </h1>
        </CardTitle>
        <CardDescription>
          We sent you a verification link. Open it to activate your account.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center gap-4 px-0">
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="w-full"
          disabled={cooldown > 0 || resendMutation.isPending}
          onClick={handleResendClick}
        >
          {resendMutation.isPending
            ? "Sending…"
            : cooldown > 0
              ? `Resend email (${cooldown}s)`
              : "Resend verification email"}
        </Button>

        {/* Polite announcement — stays in DOM so the live region is registered before it fires */}
        <p role="status" className="text-small text-ink-muted empty:hidden">
          {resendMutation.isSuccess ? "Link sent again." : ""}
        </p>
        {resendError && (
          <p role="alert" className="text-small text-destructive">
            {resendError}
          </p>
        )}

        <p className="text-small text-ink-muted text-center">
          Already verified? <TextLink href="/login">Log in</TextLink>
        </p>
      </CardContent>
    </>
  );
}
