// Single source of truth for Backspace branches.
// Keep the ids in sync with the backend copy at config/locations.js

export type LocationId = "noida" | "delhi";

export type BranchLocation = {
  id: LocationId;
  name: string;
  shortAddress: string;
  address: string;
  mapsUrl: string;
  hours: string;
  isOpen: boolean;
};

export const DEFAULT_LOCATION_ID: LocationId = "noida";

export const LOCATIONS: BranchLocation[] = [
  {
    id: "noida",
    name: "Noida",
    shortAddress: "B.K. Tower, Sector 63, Noida",
    address: "B.K. Tower, H-65, Sector-63, Noida, Uttar Pradesh 201301",
    mapsUrl: "https://maps.app.goo.gl/gT3SaCGFJXQy59KL6",
    hours: "Mon\u2013Sat: Open 24 hours. Sunday: Closed.",
    isOpen: true,
  },
  {
    id: "delhi",
    name: "Delhi",
    shortAddress: "Barakhamba Road, Connaught Place",
    address:
      "906 & 907, Akashdeep Building, 26A, Barakhamba Road, Connaught Place, New Delhi - 110001",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=906%20%26%20907%2C%20Akashdeep%20Building%2C%2026A%2C%20Barakhamba%20Road%2C%20Connaught%20Place%2C%20New%20Delhi%20-%20110001",
    hours: "Mon\u2013Sat: 9:00 AM \u2013 7:00 PM",
    isOpen: true,
  },
];

export const LOCATION_IDS = LOCATIONS.map((location) => location.id);

const DELHI_HINTS = ["delhi", "connaught", "barakhamba", "akashdeep", "110001"];

/**
 * Older workspace records stored free text ("Noida", "Sector-63", "New Delhi")
 * or nothing at all, so map whatever we get onto a known branch id.
 */
export function normalizeLocation(value?: string | null): LocationId {
  const name = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (!name) return DEFAULT_LOCATION_ID;
  if (name === "noida" || name === "delhi") return name;
  if (DELHI_HINTS.some((hint) => name.includes(hint))) return "delhi";
  return DEFAULT_LOCATION_ID;
}

export function getLocation(id: LocationId): BranchLocation {
  return LOCATIONS.find((location) => location.id === id) ?? LOCATIONS[0];
}

export function locationName(value?: string | null): string {
  return getLocation(normalizeLocation(value)).name;
}
