import axios from "axios";
import { normalizeLocation, type LocationId } from "./locations";

const PRODUCTION_API = "https://backspace-backend-1.onrender.com";
const CACHE_KEY = "backspace:workspaces:v1";
const CACHE_TTL_MS = 5 * 60 * 1000;

type CacheEntry<T> = { savedAt: number; data: T[] };

/**
 * The API lives on Render, where a cold instance can take several seconds to
 * answer. Every page that lists workspaces used to refetch from scratch on
 * mount, so visitors stared at skeletons on each navigation. We now keep the
 * last response in memory and in sessionStorage and serve it immediately,
 * revalidating in the background.
 */
let memoryCache: CacheEntry<unknown> | null = null;
let inFlight: Promise<unknown[]> | null = null;

/** Rejects when the caller's own signal aborts, so one unmounting component
 *  cannot cancel the shared request that other components are waiting on. */
function abortion(signal?: AbortSignal): Promise<never> | null {
  if (!signal) return null;
  if (signal.aborted) return Promise.reject(new DOMException("Aborted", "AbortError"));

  return new Promise((_resolve, reject) => {
    signal.addEventListener(
      "abort",
      () => reject(new DOMException("Aborted", "AbortError")),
      { once: true }
    );
  });
}

const workspacesUrl = () =>
  import.meta.env.DEV ? "/api/workspaces" : `${PRODUCTION_API}/api/workspaces`;

function readSessionCache<T>(): CacheEntry<T> | null {
  if (typeof sessionStorage === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEntry<T>;
    return Array.isArray(parsed?.data) ? parsed : null;
  } catch {
    return null;
  }
}

function writeSessionCache<T>(entry: CacheEntry<T>) {
  if (typeof sessionStorage === "undefined") return;
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    // Private mode or a full quota - the in-memory cache still applies.
  }
}

/** Cached workspaces if we have any, regardless of age. Never hits the network. */
export function getCachedWorkspaces<T>(): T[] | null {
  if (memoryCache) return memoryCache.data as T[];

  const stored = readSessionCache<T>();
  if (stored) {
    memoryCache = stored as CacheEntry<unknown>;
    return stored.data;
  }

  return null;
}

async function requestWorkspaces<T>(): Promise<T[]> {
  // Deliberately not tied to any caller's AbortSignal - this promise is shared.
  const { data } = await axios.get<T[] | { workspaces?: T[] }>(workspacesUrl());
  const list = Array.isArray(data) ? data : data?.workspaces ?? [];

  const entry: CacheEntry<T> = { savedAt: Date.now(), data: list };
  memoryCache = entry as CacheEntry<unknown>;
  writeSessionCache(entry);

  return list;
}

export async function getPublicWorkspaces<T>(signal?: AbortSignal): Promise<T[]> {
  const cached = memoryCache ?? readSessionCache<T>();
  if (cached && Date.now() - cached.savedAt < CACHE_TTL_MS) {
    memoryCache = cached as CacheEntry<unknown>;
    return cached.data as T[];
  }

  // Collapse concurrent callers (Home and WorkspacePage can both mount) into
  // one request.
  if (!inFlight) {
    inFlight = requestWorkspaces<T>().finally(() => {
      inFlight = null;
    }) as Promise<unknown[]>;
  }

  const shared = inFlight;
  const aborted = abortion(signal);

  try {
    const result = aborted ? await Promise.race([shared, aborted]) : await shared;
    return result as T[];
  } catch (error) {
    if ((error as Error)?.name === "AbortError") throw error;
    // Serve a stale copy rather than an empty grid if the API is unreachable.
    if (cached) return cached.data as T[];
    throw error;
  }
}

/** Warm the cache early (called from a page shell before React renders the grid). */
export function prefetchWorkspaces() {
  void getPublicWorkspaces().catch(() => undefined);
}

export function workspaceLocationId({ location }: { location?: string }): LocationId {
  return normalizeLocation(location);
}

export function isWorkspaceAtLocation(
  workspace: { location?: string },
  locationId: LocationId
) {
  return workspaceLocationId(workspace) === locationId;
}

/** @deprecated kept so older call sites keep compiling - prefer isWorkspaceAtLocation. */
export function isNoidaWorkspace(workspace: { location?: string }) {
  return isWorkspaceAtLocation(workspace, "noida");
}
