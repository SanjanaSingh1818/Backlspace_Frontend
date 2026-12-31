import type { ComponentProps } from "react";
import WorkspaceCard from "./WorkspaceCard";

export type ListedWorkspace = ComponentProps<typeof WorkspaceCard>["workspace"] & {
  location?: string;
};

export default function WorkspaceGrid({
  workspaces,
  onCtaClick,
  showLocation = false,
}: {
  workspaces: ListedWorkspace[];
  /** Receives the workspace whose CTA was clicked. */
  onCtaClick?: (workspace: ListedWorkspace) => void;
  showLocation?: boolean;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-10 lg:grid-cols-3">
      {workspaces.map((workspace, i) => (
        <WorkspaceCard
          key={workspace._id}
          workspace={workspace}
          onCtaClick={onCtaClick ? () => onCtaClick(workspace) : undefined}
          // First row loads eagerly so the grid has something painted
          // immediately; the rest stay lazy.
          priority={i < 3}
          showLocation={showLocation}
        />
      ))}
    </div>
  );
}
