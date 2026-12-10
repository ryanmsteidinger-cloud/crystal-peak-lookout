/**
 * Prefix a site path with Astro's configured base.
 * `import.meta.env.BASE_URL` is always `/` or `/subpath/`, with a trailing slash.
 * Absolute URLs, mailto/tel, and hashes are left alone.
 * A path that already includes the base is left alone, so this is safe to apply
 * to Astro-generated asset URLs and to `Astro.url.pathname`.
 */
export function withBase(path: string): string {
  if (!path || /^(?:[a-z][a-z0-9+.-]*:|#)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  if (base !== '/' && (path === base || path.startsWith(base))) return path;
  const suffix = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${suffix}`;
}

/** Absolute URL for canonical, Open Graph, JSON-LD, and sitemap links. */
export function absUrl(origin: URL, path: string): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(path)) return path;
  return new URL(withBase(path), origin).href;
}
