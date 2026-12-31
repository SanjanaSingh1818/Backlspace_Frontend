import type { ComponentProps } from "react";
import { motion } from "framer-motion";
import WorkspaceCard from "./WorkspaceCard";

export type ListedWorkspace = ComponentProps<typeof WorkspaceCard>["workspace"] & {
  location?: string;
};

export default function WorkspaceGrid({ workspaces, onCtaClick }: {
  workspaces: ListedWorkspace[];
  onCtaClick?: () => void;
}) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.1,
          },
        },
      }}
      className="grid grid-cols-2 gap-3 sm:gap-10 lg:grid-cols-3"
    >
      {workspaces.map((workspace, i) => (
        <motion.div
          key={workspace._id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.5,
            delay: Math.min(i * 0.05, 0.3),
          }}
        >
          <WorkspaceCard
            workspace={workspace}
            onCtaClick={onCtaClick}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
