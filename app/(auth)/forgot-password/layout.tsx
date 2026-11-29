import type { ReactNode } from "react";

import { AuthLayout, AuthRecoverySteps } from "@/components/layout/auth-layout";

export default function ForgotPasswordLayout({ children }: { children: ReactNode }) {
  return (
    <AuthLayout
      headline="Locked out? You’ll be back on your board shortly."
      subline="Resetting your password takes three quick steps."
      panel={<AuthRecoverySteps />}
    >
      {children}
    </AuthLayout>
  );
}
