export const siteOrigin = "https://backspacecoworking.com";

const brand = "Backspace Coworking";
const logo = siteOrigin + "/share/backspace-logo.png";
const officePhoto = siteOrigin + "/share/backspace-noida.jpg";
const organizationId = siteOrigin + "/#organization";
const websiteId = siteOrigin + "/#website";

const noidaOpenDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const noidaWorkspaceHours = "Mon\u2013Sat: Open 24 hours. Sunday: Closed.";

const noidaBusiness = {
  "@type": "LocalBusiness",
  "@id": siteOrigin + "/contact#noida",
  name: brand + " ? B.K. Tower, Noida",
  url: siteOrigin + "/contact",
  branchOf: { "@id": organizationId },
  telephone: "+919999385375",
  image: officePhoto,
  address: {
    "@type": "PostalAddress",
    streetAddress: "B.K. Tower, H-65, Sector 63",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 28.6271334,
    longitude: 77.3767463,
  },
  hasMap: "https://maps.app.goo.gl/gT3SaCGFJXQy59KL6",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: noidaOpenDays,
      opens: "00:00",
      closes: "23:59",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "00:00",
      closes: "00:00",
    },
  ],
};

export function pageSeo(path, page) {
  const url = siteOrigin + path;
  const title = page.title;
  const description = page.description;
  const image = page.branch === "delhi" ? logo : officePhoto;
  const imageAlt = page.branch === "delhi" ? "Backspace Coworking logo" : "Backspace Coworking lounge in Noida Sector 63";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      ...(path === "/" || path === "/contact" ? [noidaBusiness] : []),
      {
        "@type": "Organization",
        "@id": organizationId,
        name: brand,
        url: siteOrigin + "/",
        logo,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteOrigin + "/",
        name: brand,
        publisher: { "@id": organizationId },
        inLanguage: "en",
      },
      {
        "@type": page.type ?? "WebPage",
        "@id": url + "#webpage",
        url,
        name: page.heading ?? title,
        description,
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        inLanguage: "en",
        ...(page.heading && page.branch ? {
          spatialCoverage: {
            "@type": "Place",
            name: page.heading.replace(/^Coworking Space Near /, ""),
          },
        } : {}),
      },
    ],
  };

  return {
    title,
    url,
    schema: JSON.stringify(schema).replaceAll("<", "\\u003c"),
    names: {
      description,
      robots: page.pendingLocationVerification ? "noindex, follow" : "index, follow, max-image-preview:large",
      "twitter:card": page.branch === "delhi" ? "summary" : "summary_large_image",
      "twitter:title": title,
      "twitter:description": description,
      "twitter:image": image,
      "twitter:image:alt": imageAlt,
    },
    properties: {
      "og:type": "website",
      "og:site_name": brand,
      "og:url": url,
      "og:title": title,
      "og:description": description,
      "og:image": image,
      "og:image:alt": imageAlt,
    },
  };
}
