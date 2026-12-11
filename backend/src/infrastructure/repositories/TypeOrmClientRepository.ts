import type { DataSource, Repository } from "typeorm";
import type { Client } from "../../domain/client/Client";
import type { ClientRepository } from "../../domain/client/ClientRepository";
import { ClientSchema } from "../database/schemas/ClientSchema";

export class TypeOrmClientRepository implements ClientRepository {
  private readonly repo: Repository<Client>;

  constructor(dataSource: DataSource) {
    this.repo = dataSource.getRepository(ClientSchema);
  }

  findVisible(): Promise<Client[]> {
    return this.repo.find({ where: { visible: true }, order: { sortOrder: "ASC", createdAt: "ASC" } });
  }
}
