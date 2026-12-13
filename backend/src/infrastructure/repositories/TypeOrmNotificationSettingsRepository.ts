import type { DataSource, Repository } from "typeorm";
import type { NotificationSettingsReader } from "../../application/notification/Notifier";
import { NotificationSettingsSchema, type NotificationSettingsRow } from "../database/schemas/NotificationSettingsSchema";

/** Read-only: the CMS writes this single row. */
export class TypeOrmNotificationSettingsRepository implements NotificationSettingsReader {
  private readonly repo: Repository<NotificationSettingsRow>;

  constructor(dataSource: DataSource) {
    this.repo = dataSource.getRepository(NotificationSettingsSchema);
  }

  async get() {
    const row = await this.repo.findOneBy({ id: 1 });
    return { leadRecipients: row?.leadRecipients ?? [] };
  }
}
