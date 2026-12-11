import type { ClientRepository } from "../../domain/client/ClientRepository";

/** What the landing page may see — no visibility / ordering / timestamps. */
export interface PublicClient {
  id: string;
  name: string;
  link: string | null;
  logoUrl: string | null;
}

/** "Trusted by teams at" — clients the CMS marks visible, in CMS order. */
export class ListPublicClients {
  /** `uploadsBaseUrl`: where the CMS serves locally-stored logos (`/api/uploads/...`). R2 logos are already absolute. */
  constructor(
    private readonly clients: ClientRepository,
    private readonly uploadsBaseUrl: string,
  ) {}

  async execute(): Promise<PublicClient[]> {
    const rows = await this.clients.findVisible();
    return rows.map((c) => ({
      id: c.id,
      name: c.name,
      link: c.link,
      logoUrl: c.logoUrl && !/^https?:\/\//.test(c.logoUrl) ? this.uploadsBaseUrl + c.logoUrl : c.logoUrl,
    }));
  }
}
