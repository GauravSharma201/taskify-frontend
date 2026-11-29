"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

import { IconBadge } from "@/components/common/icon-badge";
import { Button } from "@/components/ui/button";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

/** Shown in place of the form once the new password is saved. */
export function ResetPasswordSuccess() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // The card content changed in place: move focus so screen readers announce it.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <>
      <CardHeader className="justify-items-center gap-1 px-0 text-center">
        <IconBadge icon={ShieldCheck} className="mb-3" />
        <CardTitle>
          <h1 ref={headingRef} tabIndex={-1} className="text-heading-1 outline-none">
            Password updated
          </h1>
        </CardTitle>
        <CardDescription>You can now log in with your new password.</CardDescription>
      </CardHeader>

      <CardContent className="px-0">
        <Button size="lg" className="w-full" asChild>
          <Link href="/login">Log in</Link>
        </Button>
      </CardContent>
    </>
  );
}
