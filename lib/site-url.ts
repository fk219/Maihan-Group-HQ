const LOCAL_URL = 'http://localhost:3000';

function readOrigin(value: string | undefined): string | null {
  const raw = value?.trim();
  if (!raw) return null;

  try {
    // Vercel's system hostname variables omit the protocol; accept both forms.
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    return url.origin;
  } catch {
    return null;
  }
}

/**
 * Public site URL used for canonical links, Open Graph, sitemap and robots.
 * Precedence: explicit site URL, the Vercel hostname for the current environment,
 * then local development.
 */
export function getSiteUrl(): string {
  const vercelOrigin =
    process.env.VERCEL_ENV === 'production'
      ? (readOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
        readOrigin(process.env.VERCEL_URL))
      : (readOrigin(process.env.VERCEL_URL) ??
        readOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL));

  return (
    readOrigin(process.env.NEXT_PUBLIC_SITE_URL) ??
    vercelOrigin ??
    LOCAL_URL
  );
}
