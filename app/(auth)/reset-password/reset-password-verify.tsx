"use client";

import { useEffect } from "react";
import { useMutation } from "@tanstack/react-query";

import { resetPasswordVerify } from "@/lib/api/endpoints/auth";

import { ResetPasswordForm } from "./reset-password-form";
import { ResetPasswordInvalidLink } from "./reset-password-invalid-link";

/**
 * Fires POST /auth/reset-password/verify on mount.
 * Routes to the password form on 200, or to the invalid-link view on 400 / network error.
 * Rendered inside the Card wrapper in page.tsx so it inherits the card's padding.
 */
export function ResetPasswordVerify({ token }: { token: string }) {
  const verifyMutation = useMutation({ mutationFn: resetPasswordVerify });

  useEffect(() => {
    verifyMutation.mutate({ token });
  }, []); // fires once — token comes from the URL and never changes

  if (verifyMutation.isPending || verifyMutation.isIdle) return null; // empty card (<200ms locally)
  if (verifyMutation.isError) return <ResetPasswordInvalidLink />;
  return <ResetPasswordForm token={token} />;
}
