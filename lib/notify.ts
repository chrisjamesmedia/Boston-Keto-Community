import { readRuntimeEnv } from "@/lib/env";

export type OrganizerNotice = {
  subject: string;
  text: string;
};

async function notificationConfig() {
  return {
    apiKey: await readRuntimeEnv("RESEND_API_KEY"),
    to: await readRuntimeEnv("NOTIFICATION_EMAIL"),
    from: await readRuntimeEnv("NOTIFICATION_FROM_EMAIL"),
  };
}

export async function notificationsConfigured() {
  const config = await notificationConfig();
  return Boolean(config.apiKey && config.to && config.from);
}

export async function notifyOrganizer(notice: OrganizerNotice) {
  const config = await notificationConfig();
  if (!config.apiKey || !config.to || !config.from) {
    console.info(
      "Notification email skipped: set RESEND_API_KEY, NOTIFICATION_EMAIL, and NOTIFICATION_FROM_EMAIL to alert Chris.",
    );
    return { sent: false as const, reason: "unconfigured" as const };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        subject: notice.subject,
        text: notice.text,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error("Notification email failed", response.status, detail.slice(0, 300));
      return { sent: false as const, reason: "provider_error" as const };
    }

    return { sent: true as const };
  } catch (error) {
    console.error("Notification email failed", error);
    return { sent: false as const, reason: "network_error" as const };
  }
}

export function clip(value: string, max = 280) {
  const trimmed = value.trim();
  if (trimmed.length <= max) return trimmed;
  return `${trimmed.slice(0, max - 1)}…`;
}
