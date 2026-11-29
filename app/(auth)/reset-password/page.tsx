import type { Metadata } from "next";

import { Card } from "@/components/ui/card";

import { ResetPasswordForm } from "./reset-password-form";
import { ResetPasswordInvalidLink } from "./reset-password-invalid-link";

export const metadata: Metadata = {
  title: "Set new password",
};

// This route reads searchParams on every request — it cannot be prerendered statically.
export const instant = false;

/** Opened from the reset email: /reset-password?token=<jwt> (docs/api_contracts/auth.md). */
export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  return (
    <Card className="w-full max-w-[434px] gap-6 px-6 py-8 shadow-raised sm:px-10">
      {/* TODO: connect to backend — check the token (POST /auth/reset-password/verify) and pass it to the form */}
      {token ? <ResetPasswordForm /> : <ResetPasswordInvalidLink />}
    </Card>
  );
}
