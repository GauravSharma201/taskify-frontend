import { UserAvatar } from "@/components/common/user-avatar";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { Demo, SAMPLE_PEOPLE, Showcase } from "../gallery";

export function PrimitivesDisplay() {
  return (
    <>
      <Showcase id="card" summary="White container, 8px radius, shadow-card. The login card adds shadow-raised.">
        <div className="grid gap-6 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Card title</CardTitle>
              <CardDescription>Card description in body ink-muted.</CardDescription>
            </CardHeader>
            <CardContent className="text-body">Content area.</CardContent>
            <CardFooter className="gap-2">
              <Button size="sm">Save</Button>
              <Button size="sm" variant="ghost">
                Cancel
              </Button>
            </CardFooter>
          </Card>
          <Card className="shadow-raised">
            <CardHeader>
              <CardTitle>With shadow-raised</CardTitle>
              <CardDescription>As used for the auth card.</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </Showcase>

      <Showcase id="separator" summary="1px divider. For a line with text in the middle use FieldSeparator.">
        <Demo label="horizontal Â· vertical" className="flex flex-col gap-4">
          <Separator />
          <div className="flex h-6 items-center gap-3 text-small text-ink-muted">
            Privacy <Separator orientation="vertical" /> Terms <Separator orientation="vertical" /> Help
          </div>
        </Demo>
      </Showcase>

      <Showcase id="avatar" summary="Raw shadcn avatar. Prefer UserAvatar; AvatarGroup is the base for the future AvatarStack.">
        <Demo label="size">
          <Avatar size="sm">
            <AvatarFallback>SM</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>MD</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>LG</AvatarFallback>
          </Avatar>
        </Demo>
        <Demo label="AvatarGroup">
          <AvatarGroup>
            {SAMPLE_PEOPLE.slice(0, 4).map((n) => (
              <UserAvatar key={n} name={n} />
            ))}
          </AvatarGroup>
        </Demo>
      </Showcase>
    </>
  );
}
