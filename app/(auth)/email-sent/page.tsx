import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { Card } from "@/components/ui/card";

import { EmailSentView } from "./email-sent-view";

export const metadata: Metadata = {
  title: "Check your email",
};

// This route reads searchParams on every request — it cannot be prerendered statically.
export const instant = false;

export default async function EmailSentPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;

  // Can't show or resend without an email — send the user back to start
  if (!email) redirect("/signup");

  return (
    <Card className="w-full max-w-[434px] gap-6 px-6 py-8 shadow-raised sm:px-10">
      <EmailSentView email={email} />
    </Card>
  );
}
