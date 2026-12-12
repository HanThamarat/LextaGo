/**
 * `cacheLife` for a CMS fetch that failed (the caller shows its fallback): refreshed in the background
 * after 15 s so it recovers fast. `expire` stays at 5 min — Next treats anything shorter as runtime data,
 * which breaks prerendering when the API is unreachable (always the case during `next build` in Docker).
 */
export const CMS_UNAVAILABLE = { stale: 30, revalidate: 15, expire: 300 } as const;
