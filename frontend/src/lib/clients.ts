import { cacheLife } from "next/cache";
import { CMS_UNAVAILABLE } from "@/lib/cmsCache";
import { clientLogos } from "@/data/home";
import { API_INTERNAL_URL } from "@/lib/site";

/** Shape of `GET /api/clients` (visible clients in the CMS, in CMS order). */
export interface CmsClient {
  id: string;
  name: string;
  link: string | null;
  /** Absolute URL, or null → the name is shown as text. */
  logoUrl: string | null;
}

const fallback: CmsClient[] = clientLogos.map((name) => ({ id: name, name, link: null, logoUrl: null }));

/**
 * Clients for the "Trusted by teams at" strip. If the API is unreachable the bundled
 * names are used (cached only briefly so it recovers fast); an empty CMS list stays empty.
 */
export async function getClients(): Promise<CmsClient[]> {
  "use cache";
  try {
    const res = await fetch(`${API_INTERNAL_URL}/api/clients`);
    if (!res.ok) throw new Error(`GET /api/clients → ${res.status}`);
    const { clients } = (await res.json()) as { clients: CmsClient[] };
    cacheLife("minutes");
    return clients;
  } catch (error) {
    console.error("[clients] could not load from the CMS:", error);
    cacheLife(CMS_UNAVAILABLE);
    return fallback;
  }
}
