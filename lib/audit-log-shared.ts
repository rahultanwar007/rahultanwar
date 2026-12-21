export interface AuditLogEntry {
  id: string;
  actorId: string | null;
  actorEmail: string | null;
  action: string;
  entityType: string;
  entityId: string | null;
  summary: string | null;
  ipHash: string | null;
  metadata: Record<string, unknown> | null;
  createdAt: Date;
}

const ACTION_LABELS: Record<string, string> = {
  "auth.sign_in": "Admin sign-in",
  "project.create": "Created project",
  "project.update": "Updated project",
  "project.delete": "Deleted project",
  "project.screenshot_capture": "Captured screenshots",
  "post.create": "Created post",
  "post.update": "Updated post",
  "post.delete": "Deleted post",
  "post.preview_link": "Created draft preview",
  "media.upload": "Uploaded media",
  "media.delete": "Deleted media",
  "inquiry.status_update": "Updated inquiry stage",
  "inquiry.promote_lead": "Promoted warm lead",
  "inquiry.delete": "Deleted inquiry",
  "settings.reply_templates_update": "Updated reply templates",
  "settings.update": "Updated site settings",
  "settings.resume_upload": "Uploaded resume",
  "service.create": "Created service",
  "service.update": "Updated service",
  "service.delete": "Deleted service",
  "skill.create": "Created skill",
  "skill.update": "Updated skill",
  "skill.delete": "Deleted skill",
  "experience.create": "Created experience",
  "experience.update": "Updated experience",
  "experience.delete": "Deleted experience",
  "testimonial.create": "Created testimonial",
  "testimonial.update": "Updated testimonial",
  "testimonial.delete": "Deleted testimonial",
  "subscriber.delete": "Deleted subscriber",
  "subscriber.toggle_status": "Toggled subscriber",
  "newsletter.send": "Sent newsletter",
  "backup.create": "Content backup",
};

export function formatAuditActionLabel(action: string): string {
  return ACTION_LABELS[action] || action;
}
