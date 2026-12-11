import type { Request, Response } from "express";
import type { ListPublicClients } from "../../../application/client/ListPublicClients";

export class ClientController {
  constructor(private readonly listPublic: ListPublicClients) {}

  /** GET /api/clients — public */
  list = async (_req: Request, res: Response) => {
    res.json({ clients: await this.listPublic.execute() });
  };
}
