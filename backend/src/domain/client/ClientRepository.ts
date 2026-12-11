import type { Client } from "./Client";

/** Port — the landing site only reads clients; the CMS writes them. */
export interface ClientRepository {
  /** Visible clients, ordered by `sortOrder`. */
  findVisible(): Promise<Client[]>;
}
