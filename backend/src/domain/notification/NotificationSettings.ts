/** Mirrors lextago-cms/backend — the CMS owns the schema (Admin · Settings → Notifications); this service only reads it. */
export interface NotificationSettings {
  /** Every address gets a mail for each new brief. Empty = nobody is emailed. */
  leadRecipients: string[];
  /** Email the assignee when a task is assigned to them (CMS only). */
  taskAssignedEnabled: boolean;
}
