export function getSiteUrl(): URL | undefined {
  const configured = process.env.SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (!configured) {
    return undefined;
  }

  try {
    const url = new URL(configured.startsWith("http") ? configured : `https://${configured}`);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return undefined;
    }
    return new URL(url.origin);
  } catch {
    return undefined;
  }
}
