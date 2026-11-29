import type { ReactNode } from "react";

import { AuthLayout, AuthRecoverySteps } from "@/components/layout/auth-layout";

export default function ResetPasswordLayout({ children }: { children: ReactNode }) {
  return (
    <AuthLayout
      headline="Almost there — choose a new password."
      subline="Your link is verified. Pick something strong you haven’t used before."
      panel={<AuthRecoverySteps current={3} />}
    >
      {children}
    </AuthLayout>
  );
}
