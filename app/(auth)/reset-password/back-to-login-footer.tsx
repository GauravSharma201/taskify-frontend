import { ChevronLeft } from "lucide-react";

import { TextLink } from "@/components/common/text-link";
import { CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

/** Divider + "‹ Back to log in" at the bottom of the reset-password card. */
export function BackToLoginFooter() {
  return (
    <CardFooter className="flex-col gap-4 px-0">
      <Separator />
      <TextLink href="/login">
        <ChevronLeft aria-hidden="true" />
        Back to log in
      </TextLink>
    </CardFooter>
  );
}
