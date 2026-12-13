import type { Lead } from "../../domain/lead/Lead";
import type { Mailer } from "../../domain/notification/Mailer";
import type { NotificationSettings } from "../../domain/notification/NotificationSettings";
import { newLeadEmail } from "./emailTemplates";

/** Port — reads the recipients the studio configured in the CMS. */
export interface NotificationSettingsReader {
  get(): Promise<Pick<NotificationSettings, "leadRecipients">>;
}

/**
 * Emails the studio about new briefs. Fire-and-forget: never throws and callers must not await it,
 * so a mail outage can't fail or slow the public brief form.
 */
export class Notifier {
  constructor(
    private readonly mailer: Mailer,
    private readonly settings: NotificationSettingsReader,
    private readonly adminUrl: string,
  ) {}

  newLead(lead: Pick<Lead, "name" | "email" | "scope" | "source">): void {
    void (async () => {
      try {
        const { leadRecipients } = await this.settings.get();
        if (!leadRecipients.length) {
          console.warn("[mail] new lead saved but no recipients are set (Admin → Settings → Notifications)");
          return;
        }
        await this.mailer.send({ to: leadRecipients, ...newLeadEmail(lead, `${this.adminUrl}/en/admin/leads`) });
      } catch (error) {
        console.error("[mail] new lead notification failed:", error instanceof Error ? error.message : error);
      }
    })();
  }
}
