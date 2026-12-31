import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";
import { prefetchWorkspaces } from "./lib/publicWorkspaces";

// Start the workspaces request immediately, in parallel with React booting,
// instead of waiting for the grid component to mount. The API lives on Render
// where a cold start can take seconds, so this head start is worth a lot.
if (typeof window !== "undefined") {
  prefetchWorkspaces();
}

const loadApp = () => import("./App");
const App = React.lazy(loadApp);
const loadLocationRoute = () => import("./pages/NearbyLocationPage");
const NearbyLocationRoute = React.lazy(loadLocationRoute);
type LocationRoute = Awaited<ReturnType<typeof loadLocationRoute>>["default"];

function Site({
  preloadedRoute: PreloadedRoute,
  preloadedApp: PreloadedApp,
}: {
  preloadedRoute?: LocationRoute;
  preloadedApp?: Awaited<ReturnType<typeof loadApp>>["default"];
}) {
  const { pathname } = useLocation();

  if (PreloadedRoute && pathname.startsWith("/coworking-space-near-")) {
    return <PreloadedRoute pathname={pathname} fallback={<React.Suspense fallback={null}><App /></React.Suspense>} />;
  }

  return (
    <React.Suspense fallback={null}>
      {pathname.startsWith("/coworking-space-near-")
        ? <NearbyLocationRoute pathname={pathname} fallback={<App />} />
        : PreloadedApp ? <PreloadedApp /> : <App />}
    </React.Suspense>
  );
}

function siteMarkup(props: React.ComponentProps<typeof Site> = {}) {
  return (
    <React.StrictMode>
      <HelmetProvider>
        <BrowserRouter>
          <Site {...props} />
        </BrowserRouter>
      </HelmetProvider>
    </React.StrictMode>
  );
}

const root = document.getElementById("root")!;
if (root.dataset.prerendered === "location") {
  loadLocationRoute().then(({ default: route }) => {
    ReactDOM.hydrateRoot(root, siteMarkup({ preloadedRoute: route }));
  });
} else if (root.dataset.prerendered === "core") {
  // Core pages keep their existing client-only randomized animations.
  // Leave static content visible until the interactive app is ready.
  loadApp().then(({ default: app }) => {
    ReactDOM.createRoot(root).render(siteMarkup({ preloadedApp: app }));
  });
} else {
  ReactDOM.createRoot(root).render(siteMarkup());
}
