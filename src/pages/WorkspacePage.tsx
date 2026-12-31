import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { MapPin, Search } from "lucide-react";
import {
  getCachedWorkspaces,
  getPublicWorkspaces,
  isWorkspaceAtLocation,
} from "../lib/publicWorkspaces";
import {
  DEFAULT_LOCATION_ID,
  LOCATIONS,
  getLocation,
  type LocationId,
} from "../lib/locations";
import WorkspaceGrid, { type ListedWorkspace } from "../components/WorkspaceGrid";

// Fixed positions - previously randomised on every render.
const BACKGROUND_SHAPES = Array.from({ length: 15 }, (_, i) => ({
  top: `${(i * 17) % 90}%`,
  left: `${(i * 29) % 90}%`,
  size: 25 + ((i * 7) % 30),
  rotate: i * 40,
  duration: 18 + i * 2,
}));

export default function WorkspacesPage() {
  // Paint instantly from cache when we have it, so navigating back to this page
  // does not show a spinner for an already-fetched list.
  const cached = getCachedWorkspaces<ListedWorkspace>();
  const [workspaces, setWorkspaces] = useState<ListedWorkspace[]>(cached ?? []);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(!cached);
  const [activeLocation, setActiveLocation] = useState<LocationId>(DEFAULT_LOCATION_ID);
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();

    getPublicWorkspaces<ListedWorkspace>(controller.signal)
      .then((data) => setWorkspaces(data))
      .catch((err) => {
        if (controller.signal.aborted) return;
        console.error("Error fetching workspaces:", err);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const filtered = useMemo(() => {
    const lowerSearch = search.trim().toLowerCase();

    return workspaces.filter((workspace) => {
      if (!isWorkspaceAtLocation(workspace, activeLocation)) return false;
      if (!lowerSearch) return true;

      return (
        workspace.title?.toLowerCase().includes(lowerSearch) ||
        workspace.description?.toLowerCase().includes(lowerSearch)
      );
    });
  }, [search, workspaces, activeLocation]);

  const activeBranch = getLocation(activeLocation);

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 pb-24 pt-32">
      {/* Background Geometry */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {BACKGROUND_SHAPES.map((shape, i) => (
          <motion.div
            key={i}
            className="absolute rounded-xl border border-orange-200/30"
            style={{
              top: shape.top,
              left: shape.left,
              width: `${shape.size}px`,
              height: `${shape.size}px`,
              rotate: shape.rotate,
            }}
            animate={{
              y: [0, 20, -20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: shape.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <h1 className="mb-4 text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
            Discover Our <span className="text-[#F66A13]">Workspaces</span>
          </h1>

          <div className="mx-auto mb-6 h-1 w-24 bg-gradient-to-r from-black/80 to-[#F66A13]" />

          <p className="mx-auto max-w-3xl text-lg text-gray-600 md:text-xl">
            Explore flexible and inspiring coworking environments designed for
            productivity, collaboration and comfort - now at both our Noida and
            Connaught Place locations.
          </p>
        </motion.div>

        {/* Location Selection */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mb-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2"
          role="group"
          aria-label="Choose a location"
        >
          {LOCATIONS.map((location) => {
            const isActive = location.id === activeLocation;
            const count = workspaces.filter((workspace) =>
              isWorkspaceAtLocation(workspace, location.id)
            ).length;

            return (
              <button
                key={location.id}
                type="button"
                onClick={() => setActiveLocation(location.id)}
                aria-pressed={isActive}
                className={`relative overflow-hidden rounded-2xl p-5 text-left transition-all duration-300 ${
                  isActive
                    ? "border-2 border-[#F66A13] bg-white shadow-lg"
                    : "border border-gray-200 bg-white/70 shadow-sm hover:border-[#F66A13]/50 hover:shadow-md"
                }`}
              >
                <div
                  className={`absolute right-0 top-0 rounded-bl-xl px-3 py-1 text-xs font-semibold text-white ${
                    isActive ? "bg-[#F66A13]" : "bg-gray-400"
                  }`}
                >
                  {isActive ? "Selected" : "Available"}
                </div>

                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                      isActive
                        ? "bg-gradient-to-br from-black/80 to-[#F66A13]"
                        : "bg-gray-200"
                    }`}
                  >
                    <MapPin
                      className={`h-6 w-6 ${isActive ? "text-white" : "text-gray-600"}`}
                    />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{location.name}</h2>
                    <p className="mt-1 text-sm text-gray-600">{location.shortAddress}</p>
                    {!loading && (
                      <p className="mt-1 text-xs text-gray-500">
                        {count} {count === 1 ? "workspace" : "workspaces"}
                      </p>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </motion.div>

        {/* Selected branch address */}
        <motion.p
          key={activeBranch.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="mx-auto mb-10 max-w-2xl text-center text-sm text-gray-600"
        >
          <a
            href={activeBranch.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F66A13] transition-colors"
          >
            {activeBranch.address}
          </a>
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 flex justify-center"
        >
          <div className="flex w-full max-w-md items-center rounded-xl bg-white p-2 shadow-lg">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${activeBranch.name} workspaces...`}
              aria-label="Search workspaces"
              className="flex-1 rounded-xl px-4 py-3 text-gray-700 outline-none placeholder:text-gray-400"
            />

            <button
              type="button"
              aria-label="Search"
              className="rounded-lg bg-[#F66A13] p-3 text-white transition-all hover:bg-[#dc5b0e]"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-2 gap-3 sm:gap-10 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-2xl bg-white/70 shadow-lg"
              />
            ))}
          </div>
        )}

        {/* Workspaces Grid */}
        {!loading && filtered.length > 0 && (
          <WorkspaceGrid
            workspaces={filtered}
            showLocation
            onCtaClick={() => navigate("/contact")}
          />
        )}

        {/* No Results */}
        {!loading && filtered.length === 0 && (
          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-14 text-center shadow-sm">
            <Search className="mx-auto mb-4 h-10 w-10 text-gray-400" />

            <h3 className="text-xl font-semibold text-gray-900">
              No workspaces found
            </h3>

            <p className="mt-2 text-gray-600">
              {search.trim()
                ? "Try searching with another workspace name or keyword."
                : `We are still listing workspaces for ${activeBranch.name}. Get in touch and our team will walk you through what is available.`}
            </p>
          </div>
        )}

        {/* CTA Footer */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 rounded-2xl bg-gradient-to-r from-black/80 to-[#F66A13] p-10 text-center text-white shadow-2xl md:p-14"
        >
          <h3 className="mb-4 text-3xl font-bold md:text-4xl">
            Need help choosing the right workspace?
          </h3>

          <p className="mb-8 text-lg text-orange-100">
            Our team is ready to help you find your perfect spot in{" "}
            {activeBranch.name}.
          </p>

          <button
            type="button"
            onClick={() => navigate("/contact")}
            className="rounded-xl bg-white px-8 py-3 font-bold text-[#F66A13] shadow-lg transition-all duration-300 hover:scale-105 hover:bg-gray-100 hover:shadow-xl"
          >
            Contact Us
          </button>
        </motion.div>
      </div>
    </section>
  );
}
