import { isLeadSource, LEAD_LIMITS, type Lead } from "../../domain/lead/Lead";
import type { LeadRepository } from "../../domain/lead/LeadRepository";
import type { Notifier } from "../notification/Notifier";
import { ValidationError } from "../../shared/errors/AppError";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Optional whole-baht budget: empty → null, anything else must be digits within the CMS limit. */
function parseBudget(value: unknown): number | null {
  if (value === undefined || value === null || value === "") return null;
  const raw = String(value).trim();
  if (raw === "") return null;
  if (!/^\d+$/.test(raw) || Number(raw) > LEAD_LIMITS.maxBudget) {
    throw new ValidationError("Budget must be a whole number of baht.");
  }
  return Number(raw);
}

export interface CreateLeadInput {
  name?: unknown;
  email?: unknown;
  scope?: unknown;
  source?: unknown;
  budget?: unknown;
  notes?: unknown;
}

/** Use case: "Quick brief" form on the landing page → new lead in the pipeline. */
export class CreateLead {
  constructor(
    private readonly leads: LeadRepository,
    private readonly notifier: Notifier,
  ) {}

  async execute(input: CreateLeadInput): Promise<Lead> {
    const name = text(input.name, LEAD_LIMITS.name);
    const email = text(input.email, LEAD_LIMITS.email);
    const scope = text(input.scope, LEAD_LIMITS.scope);
    const notes = text(input.notes, LEAD_LIMITS.notes) || null;
    const source = isLeadSource(input.source) ? input.source : "website";

    if (!name || !email || !scope) throw new ValidationError("Name, email and project scope are required.");
    if (!EMAIL_RE.test(email)) throw new ValidationError("Please enter a valid email address.");

    const budget = parseBudget(input.budget);

    const lead = await this.leads.create({ name, email, scope, source, budget, notes });
    this.notifier.newLead(lead); // fire-and-forget
    return lead;
  }
}
