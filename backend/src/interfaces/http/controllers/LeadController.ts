import type { Request, Response } from "express";
import type { CreateLead } from "../../../application/lead/CreateLead";

export class LeadController {
  constructor(private readonly createLead: CreateLead) {}

  /** POST /api/leads */
  create = async (req: Request, res: Response) => {
    const lead = await this.createLead.execute(req.body ?? {});
    res.status(201).json({ lead: { id: lead.id, created_at: lead.createdAt } });
  };
}
