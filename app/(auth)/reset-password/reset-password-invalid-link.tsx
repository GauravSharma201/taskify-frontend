import Link from "next/link";
import { Link2Off } from "lucide-react";

import { IconBadge } from "@/components/common/icon-badge";
import { Button } from "@/components/ui/button";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { BackToLoginFooter } from "./back-to-login-footer";

/**
 * Shown instead of the form when the link can't be used. Today: the URL has no `?token=`.
 * Once the backend is connected, also for an expired or already-used link (400 from /reset-password/verify).
 */
export function ResetPasswordInvalidLink() {
  return (
    <>
      <CardHeader className="justify-items-center gap-1 px-0 text-center">
        <IconBadge icon={Link2Off} className="mb-3" />
        <CardTitle>
          <h1 className="text-heading-1">This link isn’t valid</h1>
        </CardTitle>
        <CardDescription>Reset links work once and expire after a while. Request a new one to continue.</CardDescription>
      </CardHeader>

      <CardContent className="px-0">
        <Button size="lg" className="w-full" asChild>
          <Link href="/forgot-password">Request a new link</Link>
        </Button>
      </CardContent>

      <BackToLoginFooter />
    </>
  );
}
