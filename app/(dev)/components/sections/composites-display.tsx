import { BoardColumn } from "@/components/common/board-column";
import { IssueTypeIcon } from "@/components/common/issue-type-icon";
import { Logo } from "@/components/common/logo";
import { PasswordInput } from "@/components/common/password-input";
import { TaskCard } from "@/components/common/task-card";
import { TextLink } from "@/components/common/text-link";
import { UserAvatar } from "@/components/common/user-avatar";

import { Demo, SAMPLE_PEOPLE, Showcase } from "../gallery";

export function CompositesDisplay() {
  return (
    <>
      <Showcase id="logo" summary="Taskify mark and wordmark, drawn inline so colours follow `tone`.">
        <Demo label="tone: default Â· variant: full, mark">
          <Logo />
          <Logo variant="mark" />
        </Demo>
        <Demo label="tone: inverse (on brand-900)" className="flex items-center gap-6 rounded-lg bg-brand-900 p-4">
          <Logo tone="inverse" />
          <Logo tone="inverse" variant="mark" />
        </Demo>
      </Showcase>

      <Showcase id="text-link" summary="In-text navigation built on next/link. `default` matches Button variant=link.">
        <Demo label="variant">
          <p className="text-body text-ink-muted">
            New to Taskify? <TextLink href="/signup">Create an account</TextLink>
          </p>
          <TextLink href="/help" variant="muted" className="text-small">
            Muted (footer) link
          </TextLink>
        </Demo>
      </Showcase>

      <Showcase id="password-input" summary="Input with a Show / Hide toggle. Takes every Input prop except `type`.">
        <Demo label="states" className="grid max-w-md gap-3">
          <PasswordInput placeholder="Enter password" aria-label="Password" />
          <PasswordInput defaultValue="correct-horse" aria-label="Password with value" />
          <PasswordInput placeholder="Invalid" aria-invalid aria-label="Invalid password" />
        </Demo>
      </Showcase>

      <Showcase id="user-avatar" summary="Initials on an avatar colour picked from the name (or pinned with `color`).">
        <Demo label="size: sm Â· default Â· lg">
          <UserAvatar name="Grace Song" size="sm" />
          <UserAvatar name="Grace Song" />
          <UserAvatar name="Grace Song" size="lg" />
        </Demo>
        <Demo label="color: 1 â€“ 5">
          {([1, 2, 3, 4, 5] as const).map((c) => (
            <UserAvatar key={c} name={SAMPLE_PEOPLE[c - 1]} color={c} />
          ))}
        </Demo>
      </Showcase>

      <Showcase id="issue-type-icon" summary="16px square showing a task's type.">
        <Demo label="type">
          {(["story", "bug", "task"] as const).map((t) => (
            <span key={t} className="flex items-center gap-2 text-body">
              <IssueTypeIcon type={t} />
              {t}
            </span>
          ))}
        </Demo>
      </Showcase>

      <Showcase id="task-card" summary="Board card. In a narrow column the key truncates instead of pushing the avatar out.">
        <Demo label="examples" className="flex flex-wrap items-start gap-3 rounded-lg bg-surface-sunken p-3">
          <TaskCard
            className="w-56"
            title="Add OAuth refresh flow"
            taskKey="TSK-142"
            type="story"
            assignee={{ name: "Grace Song", color: 1 }}
          />
          <TaskCard className="w-56" title="Fix due-date timezone shift" taskKey="TSK-138" type="bug" />
          <TaskCard
            className="w-32"
            title="Narrow card"
            taskKey="TSK-1024"
            type="task"
            assignee={{ name: "Priya Nair", color: 4 }}
          />
        </Demo>
      </Showcase>

      <Showcase id="board-column" summary="Column title + count with a stack of TaskCards.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Demo label="tone: default" className="block">
            <BoardColumn title="To do" count={2}>
              <TaskCard title="Export board as CSV" taskKey="TSK-151" type="task" assignee={{ name: "Amir Khan", color: 2 }} />
              <TaskCard title="Sprint burndown chart" taskKey="TSK-129" type="story" />
            </BoardColumn>
          </Demo>
          <Demo label="tone: inverse" className="block rounded-lg bg-brand-900 p-3">
            <BoardColumn title="Done" count={1} tone="inverse">
              <TaskCard
                title="Invite teammates by email"
                taskKey="TSK-117"
                type="task"
                assignee={{ name: "Priya Nair", color: 4 }}
              />
            </BoardColumn>
          </Demo>
        </div>
      </Showcase>
    </>
  );
}
