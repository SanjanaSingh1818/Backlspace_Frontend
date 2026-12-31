import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { createPageRenderer } from "./prerender-nearby.mjs";
import { pageSeo, siteOrigin } from "../src/lib/pageSeo.mjs";

const dist = new URL("../dist/", import.meta.url);
const template = await readFile(new URL("index.html", dist), "utf8");
const rootTag = '<div id="root"></div>';
if (!template.includes(rootTag)) throw new Error("Could not locate the app root.");
const titleTag = /<title>[^<]*<\/title>/;
if (!titleTag.test(template)) throw new Error("Could not locate the HTML title.");

async function readPages(filename) {
  return JSON.parse(await readFile(new URL("../src/data/" + filename, import.meta.url), "utf8"));
}

const corePages = await readPages("siteSeo.json");
const locations = await readPages("nearbyLocations.json");
const pages = { ...corePages, ...locations };
const renderPage = await createPageRenderer(dist);

const escapeHtml = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

const shareDirectory = new URL("share/", dist);
await mkdir(shareDirectory, { recursive: true });
for (const [source, name] of [
  ["heropage.jpeg", "backspace-noida.jpg"],
  ["logo-bg.png", "backspace-logo.png"],
]) {
  await copyFile(new URL("../src/assets/" + source, import.meta.url), new URL(name, shareDirectory));
}

for (const [path, page] of Object.entries(pages)) {
  if (!/^\/[a-z0-9-]*$/.test(path)) throw new Error("Invalid page path: " + path);
  if (!page.title?.trim() || !page.description?.trim()) throw new Error("Missing SEO fields: " + path);
  if (path in locations && !/^Coworking Space Near \S/.test(page.heading)) {
    throw new Error("Missing location H1: " + path);
  }

  const seo = pageSeo(path, page);
  const head = [
    '<title data-rh="true">' + escapeHtml(seo.title) + "</title>",
    '<link data-rh="true" rel="canonical" href="' + escapeHtml(seo.url) + '" />',
    ...Object.entries(seo.names).map(([name, value]) =>
      '<meta data-rh="true" name="' + name + '" content="' + escapeHtml(value) + '" />'),
    ...Object.entries(seo.properties).map(([property, value]) =>
      '<meta data-rh="true" property="' + property + '" content="' + escapeHtml(value) + '" />'),
    '<script data-rh="true" type="application/ld+json">' + seo.schema + "</script>",
  ].join("\n    ");
  const directory = path === "/" ? dist : new URL(path.slice(1) + "/", dist);
  await mkdir(directory, { recursive: true });
  let html = template.replace(titleTag, () => head);
  const isLocation = path in locations;
  const body = renderPage(path, isLocation);
  if ([...body.matchAll(/<h1(?:\s|>)/g)].length !== 1) {
    throw new Error("Expected exactly one pre-rendered H1: " + path);
  }
  const pageKind = isLocation ? "location" : "core";
  html = html.replace(rootTag, () => '<div id="root" data-prerendered="' + pageKind + '">' + body + "</div>");
  await writeFile(new URL("index.html", directory), html);
}

const sitemapUrls = Object.entries(pages)
  .filter(([, page]) => !page.pendingLocationVerification)
  .map(([path]) => "  <url><loc>" + escapeHtml(siteOrigin + path) + "</loc></url>");
await writeFile(new URL("sitemap.xml", dist), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls,
  "  <url><loc>" + escapeHtml(siteOrigin + "/blog/") + "</loc></url>",
  "</urlset>",
  "",
].join("\n"));
await writeFile(new URL("robots.txt", dist), "User-agent: *\nAllow: /\n\nSitemap: " + siteOrigin + "/sitemap.xml\n");

console.log("Wrote SEO metadata for " + Object.keys(pages).length + " pages.");
