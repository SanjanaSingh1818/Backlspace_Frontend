export interface SeoPage {
  title: string;
  description: string;
  type?: string;
  heading?: string;
  branch?: string;
  pendingLocationVerification?: boolean;
}

export const siteOrigin: string;
export const noidaWorkspaceHours: string;

export function pageSeo(path: string, page: SeoPage): {
  title: string;
  url: string;
  schema: string;
  names: Record<string, string>;
  properties: Record<string, string>;
};
