import type { DataSource, Repository } from "typeorm";
import type { Lead, NewLead } from "../../domain/lead/Lead";
import type { LeadRepository } from "../../domain/lead/LeadRepository";
import { LeadSchema } from "../database/schemas/LeadSchema";

export class TypeOrmLeadRepository implements LeadRepository {
  private readonly repo: Repository<Lead>;

  constructor(dataSource: DataSource) {
    this.repo = dataSource.getRepository(LeadSchema);
  }

  async create(input: NewLead): Promise<Lead> {
    return this.repo.save(this.repo.create(input));
  }

  findAll(): Promise<Lead[]> {
    return this.repo.find({ order: { createdAt: "DESC" } });
  }
}
