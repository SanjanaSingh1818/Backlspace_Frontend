import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { MapPin, Search } from "lucide-react";
import WorkspaceCard from "../components/WorkspaceCard";
import { Helmet } from "react-helmet-async";

interface Workspace {
  _id: string;
  title: string;
  description: string;
  image_url: string;
  price: number;
  discount?: number;
  location?: string;
  cta_text?: string;
}

export default function WorkspacesPage() {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [filtered, setFiltered] = useState<Workspace[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  const fetchWorkspaces = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "https://backspace-backend-1.onrender.com/api/workspaces"
      );

      const data = Array.isArray(res.data)
        ? res.data
        : res.data.workspaces || [];

      setWorkspaces(data);
    } catch (err) {
      console.error("❌ Error fetching workspaces:", err);
      setWorkspaces([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const lowerSearch = search.trim().toLowerCase();

    const noidaWorkspaces = workspaces.filter((workspace) => {
      const location = workspace.location?.toLowerCase() || "";

      // Show Noida workspaces.
      // Workspaces without a location are also shown.
      const belongsToNoida =
        !location ||
        location.includes("noida") ||
        location.includes("sector 63") ||
        location.includes("sector-63");

      const matchesSearch =
        !lowerSearch ||
        workspace.title?.toLowerCase().includes(lowerSearch) ||
        workspace.description?.toLowerCase().includes(lowerSearch) ||
        location.includes(lowerSearch);

      return belongsToNoida && matchesSearch;
    });

    setFiltered(noidaWorkspaces);
  }, [search, workspaces]);

  return (
    <>
      <Helmet>
        <title>
          Coworking Workspaces in Noida Sector 63 | Backspace Coworking
        </title>

        <meta
          name="description"
          content="Explore flexible coworking workspaces in Noida Sector 63, including managed offices, private cabins, dedicated desks, hot desks and team workspaces at Backspace Coworking."
        />

        <meta
          name="robots"
          content="index, follow, max-image-preview:large"
        />

        <link
          rel="canonical"
          href="https://www.backspacecoworking.com/workspaces"
        />

        <meta
          property="og:title"
          content="Coworking Workspaces in Noida Sector 63"
        />

        <meta
          property="og:description"
          content="Discover managed offices, private cabins, dedicated desks and flexible coworking spaces at Backspace Coworking in Noida Sector 63."
        />

        <meta
          property="og:url"
          content="https://www.backspacecoworking.com/workspaces"
        />

        <meta property="og:type" content="website" />

        <meta property="og:site_name" content="Backspace Coworking" />
      </Helmet>

      <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 pb-24 pt-32">
        {/* Background Geometry */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-xl border border-orange-200/30"
              style={{
                top: `${(i * 17) % 90}%`,
                left: `${(i * 29) % 90}%`,
                width: `${25 + ((i * 7) % 30)}px`,
                height: `${25 + ((i * 11) % 30)}px`,
                rotate: i * 40,
              }}
              animate={{
                y: [0, 20, -20, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 18 + i * 2,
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
              Discover Our{" "}
              <span className="text-[#F66A13]">Workspaces</span>
            </h1>

            <div className="mx-auto mb-6 h-1 w-24 bg-gradient-to-r from-black/80 to-[#F66A13]" />

            <p className="mx-auto max-w-3xl text-lg text-gray-600 md:text-xl">
              Explore flexible and inspiring coworking environments designed
              for productivity, collaboration and comfort.
            </p>
          </motion.div>

          {/* Location Selection */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mb-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {/* Noida */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#F66A13] bg-white p-5 shadow-lg">
              <div className="absolute right-0 top-0 rounded-bl-xl bg-[#F66A13] px-3 py-1 text-xs font-semibold text-white">
                Available
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-black/80 to-[#F66A13]">
                  <MapPin className="h-6 w-6 text-white" />
                </div>

                <div className="text-left">
                  <h2 className="text-xl font-bold text-gray-900">Noida</h2>
                  <p className="mt-1 text-sm text-gray-600">
                    Sector 63, Noida
                  </p>
                </div>
              </div>
            </div>

            {/* Delhi */}
            <div
              className="relative cursor-not-allowed overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 p-5 opacity-75"
              aria-disabled="true"
            >
              <div className="absolute right-0 top-0 rounded-bl-xl bg-gray-800 px-3 py-1 text-xs font-semibold text-white">
                Coming Soon
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gray-300">
                  <MapPin className="h-6 w-6 text-gray-600" />
                </div>

                <div className="text-left">
                  <h2 className="text-xl font-bold text-gray-700">Delhi</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    New Delhi location
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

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
                placeholder="Search Noida workspace..."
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
            <div className="py-16 text-center">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#F66A13]" />

              <p className="mt-4 text-gray-600">Loading workspaces...</p>
            </div>
          )}

          {/* Workspaces Grid */}
          {!loading && filtered.length > 0 && (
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
              className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((workspace, i) => (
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
                    onCtaClick={() => {
                      document
                        .getElementById("contact")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* No Results */}
          {!loading && filtered.length === 0 && (
            <div className="rounded-2xl border border-gray-200 bg-white px-6 py-14 text-center shadow-sm">
              <Search className="mx-auto mb-4 h-10 w-10 text-gray-400" />

              <h3 className="text-xl font-semibold text-gray-900">
                No workspaces found
              </h3>

              <p className="mt-2 text-gray-600">
                Try searching with another workspace name or keyword.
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
              Our team is ready to help you find your perfect spot in Noida.
            </p>

            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="rounded-xl bg-white px-8 py-3 font-bold text-[#F66A13] shadow-lg transition-all duration-300 hover:scale-105 hover:bg-gray-100 hover:shadow-xl"
            >
              Contact Us
            </button>
          </motion.div>
        </div>
      </section>
    </>
  );
}