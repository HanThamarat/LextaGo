export const FASTWORK_URL = "https://fastwork.com/user/webdevelopments";
export const CONTACT_EMAIL = "hello@lextago.com";
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";
/** Backend URL for server-side fetches (inside Docker `localhost` is the container itself — compose sets this to the service). */
export const API_INTERNAL_URL = process.env.API_INTERNAL_URL ?? API_URL;

/** Landing anchors (`#work`) and routes (`/blog`) → a locale-prefixed href that works from any page. */
export const localizedHref = (href: string, locale: string) => `/${locale}${href}`;
