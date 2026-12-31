import { useEffect, useMemo, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { getCachedWorkspaces, getPublicWorkspaces, isWorkspaceAtLocation } from "../lib/publicWorkspaces";
import { LOCATIONS, type LocationId } from "../lib/locations";
import WorkspaceGrid, { type ListedWorkspace } from "./WorkspaceGrid";

interface WorkspaceSolutionsProps {
  onCtaClick?: (workspace: ListedWorkspace) => void;
}

// Fixed positions so these don't re-randomise on every render.
const FLOATING_SHAPES = [
  { top: "10%", left: "8%", size: 80, shape: "square" },
  { top: "25%", right: "15%", size: 64, shape: "circle" },
  { bottom: "15%", left: "25%", size: 56, shape: "triangle" },
  { top: "65%", right: "10%", size: 72, shape: "circle" },
  { bottom: "25%", right: "35%", size: 80, shape: "square" },
  { top: "40%", left: "5%", size: 48, shape: "triangle" },
  { bottom: "10%", left: "15%", size: 88, shape: "circle" },
  { top: "80%", right: "20%", size: 60, shape: "square" },
] as const;

type FilterId = LocationId | "all";

export default function WorkspaceSolutions({ onCtaClick }: WorkspaceSolutionsProps) {
  // Render straight from cache when it's warm, so returning to the home page
  // doesn't flash six skeletons while a cold Render instance wakes up.
  const cached = getCachedWorkspaces<ListedWorkspace>();
  const [workspaces, setWorkspaces] = useState<ListedWorkspace[]>(cached ?? []);
  const [loading, setLoading] = useState(!cached);
  const [filter, setFilter] = useState<FilterId>("all");

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  useEffect(() => {
    const controller = new AbortController();

    getPublicWorkspaces<ListedWorkspace>(controller.signal)
      .then(setWorkspaces)
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error("Error fetching workspaces:", error);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const visible = useMemo(
    () =>
      filter === "all"
        ? workspaces
        : workspaces.filter((workspace) => isWorkspaceAtLocation(workspace, filter)),
    [workspaces, filter]
  );

  const filters: { id: FilterId; label: string }[] = [
    { id: "all", label: "All locations" },
    ...LOCATIONS.map((location) => ({ id: location.id as FilterId, label: location.name })),
  ];

  return (
    <section id="workspaces" ref={ref} className="relative py-28 overflow-hidden">
      {/* BACKGROUND LAYERS */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          style={{ y: y1 }}
          className="absolute inset-0 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200"
        />

        <motion.div
          style={{ y: y2 }}
          className="absolute -top-32 left-1/3 w-[700px] h-[700px] bg-gradient-to-br from-red-500/25 via-black/10 to-transparent blur-[140px] rounded-full opacity-60"
        />
        <motion.div
          style={{ y: y1 }}
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-tl from-black/10 via-red-500/20 to-transparent blur-[130px] rounded-full opacity-60"
        />

        {FLOATING_SHAPES.map((s, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              top: "top" in s ? s.top : undefined,
              left: "left" in s ? s.left : undefined,
              right: "right" in s ? s.right : undefined,
              bottom: "bottom" in s ? s.bottom : undefined,
              width: `${s.size}px`,
              height: `${s.size}px`,
              borderWidth: "2px",
              borderColor: i % 2 === 0 ? "rgba(220,38,38,0.3)" : "rgba(0,0,0,0.2)",
              borderRadius: s.shape === "circle" ? "9999px" : s.shape === "square" ? "8px" : "0px",
              rotate: s.shape === "triangle" ? 45 : 0,
            }}
            animate={{
              x: [0, 40, -40, 0],
              y: [0, 25, -25, 0],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 30 + i * 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* CONTENT */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Workspace <span className="text-[#F66A13]">Solutions</span>
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="origin-center w-24 h-1 bg-gradient-to-r from-black/80 to-[#F66A13] mx-auto mb-6"
          />
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Flexible workspace solutions designed to meet every need &ndash; from
            individuals to growing teams, at our Noida and Connaught Place
            locations.
          </p>
        </motion.div>

        {/* Location filter */}
        <div className="mb-12 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by location">
          {filters.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setFilter(option.id)}
              aria-pressed={filter === option.id}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                filter === option.id
                  ? "bg-gradient-to-r from-black/80 to-[#F66A13] text-white shadow-md"
                  : "bg-white/80 text-gray-700 hover:bg-white hover:shadow-sm"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Cards */}
        {loading ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-10 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                className="h-80 rounded-2xl bg-white/60 shadow-lg animate-pulse"
              />
            ))}
          </div>
        ) : visible.length > 0 ? (
          <WorkspaceGrid
            workspaces={visible}
            showLocation
            onCtaClick={
              onCtaClick ? () => onCtaClick(visible[0]) : undefined
            }
          />
        ) : (
          <p className="rounded-2xl bg-white/70 py-12 text-center text-gray-600 shadow-sm">
            No workspaces listed for this location yet. Get in touch and our team
            will walk you through what is available.
          </p>
        )}

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mt-16"
        >
          <p className="text-gray-700 mb-4">
            Not sure which option is right for you?
          </p>
          <button
            type="button"
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 text-[#F66A13] hover:text-[#F66A13] font-semibold transition-colors"
          >
            Talk to our team
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
