const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const siteOrigin = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || (domain ? `https://${domain}` : "http://localhost:3000")
).origin;
