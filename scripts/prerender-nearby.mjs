import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { relative, resolve } from "node:path";

const require = createRequire(import.meta.url);
const { build } = createRequire(require.resolve("vite/package.json"))("esbuild");
const root = fileURLToPath(new URL("../", import.meta.url));

export async function createPageRenderer(dist) {
  const manifest = JSON.parse(await readFile(new URL(".vite/manifest.json", dist), "utf8"));
  const compiled = await build({
    stdin: {
      contents: `
        import { renderToString } from "react-dom/server";
        import { HelmetProvider } from "react-helmet-async";
        import { StaticRouter } from "react-router-dom";
        import NearbyLocationRoute from "./src/pages/NearbyLocationPage";
        import App from "./src/App";

        export function renderPage(path, isLocation) {
          return renderToString(
            <HelmetProvider>
              <StaticRouter location={path}>
                {isLocation ? <NearbyLocationRoute pathname={path} fallback={null} /> : <App />}
              </StaticRouter>
            </HelmetProvider>
          );
        }
      `,
      resolveDir: root,
      loader: "tsx",
    },
    bundle: true,
    format: "cjs",
    jsx: "automatic",
    platform: "node",
    packages: "external",
    define: { "import.meta.env.DEV": "false" },
    write: false,
    plugins: [{
      name: "production-asset-urls",
      setup(plugin) {
        plugin.onResolve({ filter: /\.(?:png|jpe?g|webp|svg|mp3|mp4)$/i }, ({ path, resolveDir }) =>
          ({ path: resolve(resolveDir, path), namespace: "production-asset" }));
        plugin.onLoad({ filter: /.*/, namespace: "production-asset" }, async ({ path }) => {
          const key = relative(root, path).replaceAll("\\", "/");
          const asset = manifest[key];
          let url;
          if (asset) {
            url = encodeURI("/" + asset.file);
          } else {
            const bytes = await readFile(path);
            // Vite inlines small PNGs instead of listing them in its manifest.
            if (!path.endsWith(".png") || bytes.length >= 4096) {
              throw new Error("Missing production asset: " + key);
            }
            url = "data:image/png;base64," + bytes.toString("base64");
          }
          return { contents: "export default " + JSON.stringify(url), loader: "js" };
        });
      },
    }],
  });
  const serverModule = { exports: {} };
  new Function("require", "module", "exports", compiled.outputFiles[0].text)(
    require, serverModule, serverModule.exports,
  );
  return serverModule.exports.renderPage;
}
