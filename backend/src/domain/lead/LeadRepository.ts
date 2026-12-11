import type { Lead, NewLead } from "./Lead";

/** Port: the application layer depends on this, infrastructure implements it. */
export interface LeadRepository {
  create(input: NewLead): Promise<Lead>;
  findAll(): Promise<Lead[]>;
}
