/**
 * Public URL of the deployed site, used for Open Graph tags, the sitemap and
 * robots.txt. Resolution order:
 * 1. NEXT_PUBLIC_SITE_URL (explicit override, e.g. a custom domain)
 * 2. VERCEL_PROJECT_PRODUCTION_URL (set automatically by Vercel builds)
 * 3. localhost for local development
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

/** "https://shalgam-app.vercel.app/" → "shalgam-app.vercel.app" */
export function getHost(url: string): string {
  return new URL(url).host;
}
