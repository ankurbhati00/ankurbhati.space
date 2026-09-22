/**
 * Public URL of the deployed site. Set NEXT_PUBLIC_SITE_URL in production so
 * Open Graph tags, the sitemap and robots.txt point at the real domain.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

/** "https://shalgam-app.vercel.app/" → "shalgam-app.vercel.app" */
export function getHost(url: string): string {
  return new URL(url).host;
}
