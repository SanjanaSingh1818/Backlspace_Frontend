import axios from "axios";

export async function getPublicWorkspaces<T>(signal?: AbortSignal): Promise<T[]> {
  const url = import.meta.env.DEV
    ? "/api/workspaces"
    : "https://backspace-backend-1.onrender.com/api/workspaces";
  const { data } = await axios.get<T[] | { workspaces?: T[] }>(url, { signal });
  return Array.isArray(data) ? data : data?.workspaces ?? [];
}

export function isNoidaWorkspace({ location }: { location?: string }) {
  const name = location?.toLowerCase() ?? "";
  return !name || name.includes("noida") || name.includes("sector 63") || name.includes("sector-63");
}
