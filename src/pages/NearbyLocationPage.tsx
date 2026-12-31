import { MapPin, Navigation } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { getPublicWorkspaces, isNoidaWorkspace } from "../lib/publicWorkspaces";
import SeoHead from "../components/SeoHead";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WorkspaceGrid, { type ListedWorkspace } from "../components/WorkspaceGrid";
import hero from "../assets/heropage.jpeg";
import locations from "../data/nearbyLocations.json";

type Location = (typeof locations)[keyof typeof locations];

const branches = {
  noida: {
    name: "Sector 63, Noida",
    address: "B.K. Tower, H-65, Sector 63, Noida, Uttar Pradesh 201301",
  },
  delhi: {
    name: "Connaught Place, New Delhi",
    address: "906 & 907, Akashdeep Building, 26A, Barakhamba Road, Connaught Place, New Delhi - 110001.",
  },
};

function NoidaWorkspaceCards() {
  const [workspaces, setWorkspaces] = useState<ListedWorkspace[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    getPublicWorkspaces<ListedWorkspace>(controller.signal)
      .then((catalog) => {
        if (!controller.signal.aborted) setWorkspaces(catalog.filter(isNoidaWorkspace));
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, []);

  if (failed || workspaces?.length === 0) {
    return (
      <p className="mt-7 text-gray-700" role="status">
        {failed ? "Workspaces could not be loaded. " : "No workspaces are currently listed. "}
        <a href="/workspaces" className="font-semibold underline">View Workspaces</a>
      </p>
    );
  }

  if (!workspaces) {
    return (
      <div className="py-16 text-center" role="status">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#F66A13]" />
        <p className="mt-4 text-gray-600">Loading workspaces...</p>
      </div>
    );
  }

  return <div className="mt-7"><WorkspaceGrid workspaces={workspaces} /></div>;
}

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F66A13]";
const button = `inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#F77423] to-[#F66A13] px-5 py-3 font-bold text-gray-950 hover:from-[#fb8339] hover:to-[#F77423] ${focus}`;

export default function NearbyLocationRoute({ pathname, fallback }: { pathname: string; fallback: ReactNode }) {
  const path = pathname.replace(/\/+$/, "");
  if (!Object.prototype.hasOwnProperty.call(locations, path)) return fallback;
  return <NearbyLocationPage key={path} path={path} page={locations[path as keyof typeof locations]} />;
}

function NearbyLocationPage({ path, page }: { path: string; page: Location }) {
  const isDelhi = page.branch === "delhi";
  const heroTextShadow = isDelhi ? "" : "max-sm:[text-shadow:0_1px_3px_rgba(0,0,0,0.95),0_1px_12px_rgba(0,0,0,0.72)]";
  const branch = isDelhi ? branches.delhi : branches.noida;
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.address)}`;
  const mapQuery = isDelhi ? branch.address : "28.6271334,77.3767463";
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=16&output=embed`;
  const questions = [
    { question: page.locationQuestion, answer: `Visit Backspace at ${branch.address}. Use the directions link above to plan your trip.` },
    { question: page.availabilityQuestion, answer: page.availabilityAnswer },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-950">
      <SeoHead path={path} page={page} />
      <Navbar />

      <main className="pt-16 md:pt-20">
        <section className="relative isolate overflow-hidden bg-gray-950 text-white">
          {!isDelhi && (
            <>
              <img src={hero} alt="" {...{ fetchpriority: "high" }} className="absolute inset-0 -z-20 h-full w-full object-cover" />
              <div className="absolute inset-0 -z-10 bg-black/45 sm:bg-black/65 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.63)_58%,rgba(0,0,0,0.18)_100%)]" />
            </>
          )}
          <div className={`${container} py-16 sm:py-24 lg:py-28`}>
            <p className={`mb-5 flex items-center gap-2 font-semibold text-[#ff985a] ${heroTextShadow}`}>
              {branch.name}
            </p>
            <h1 className={`max-w-3xl break-words text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-7xl ${heroTextShadow}`}>
              {page.heading}
            </h1>
            <p className={`mt-6 hidden max-w-xl text-lg leading-relaxed text-gray-100 sm:block ${heroTextShadow}`}>{page.introduction}</p>
            <a href="/contact" className={`${button} mt-8`}>
              {page.action}
            </a>
          </div>
        </section>

        <section className={`${container} py-12 sm:py-16`} aria-labelledby="workspace-heading">
          <h2 id="workspace-heading" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {isDelhi ? "Workspace enquiries" : "Find your workspace"}
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-gray-700">{page.workspace}</p>
          {!isDelhi && <NoidaWorkspaceCards />}
        </section>

        <section className={`${container} py-4 sm:py-6`} aria-labelledby="location-heading">
          <div className="grid gap-5 rounded-3xl bg-[#151C29] p-3 text-white sm:p-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-4">
            <div className="min-w-0 self-center px-4 py-5 sm:px-7 sm:py-8">
              <span className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-[#F66A13]/15 text-[#ff985a]">
                <MapPin size={22} aria-hidden="true" />
              </span>
              <h2 id="location-heading" className="max-w-sm text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                {isDelhi ? "Visit Backspace in Connaught Place" : "Visit Backspace in Sector 63"}
              </h2>
              <p className="mt-3 max-w-sm leading-relaxed text-gray-200">{branch.address}</p>
              <a href={directions} className={`${button} mt-6 w-full sm:w-auto`}>
                <Navigation size={17} aria-hidden="true" />
                Get Directions
              </a>
            </div>
            <div className="min-w-0 overflow-hidden rounded-2xl bg-gray-100 ring-1 ring-white/10">
              <iframe
                title={`Google Maps: Backspace in ${branch.name}`}
                src={mapUrl}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="block h-64 w-full border-0 md:h-full md:min-h-[21rem]"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <section className={`${container} py-12 sm:py-16`} aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="mb-6 text-3xl font-extrabold tracking-tight sm:text-4xl">FAQs</h2>
          <div className="divide-y divide-gray-200 rounded-xl border border-gray-200">
            {questions.map(({ question, answer }) => (
              <details key={question} className="group">
                <summary className={`flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-5 py-4 font-semibold [&::-webkit-details-marker]:hidden ${focus}`}>
                  {question}
                  <span aria-hidden="true" className="mr-1 h-2.5 w-2.5 shrink-0 rotate-45 border-b-2 border-r-2 group-open:rotate-[225deg]" />
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-gray-700">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
