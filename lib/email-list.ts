import { getDb } from "@/db";
import { emailSubscribers } from "@/db/schema";

export function firstNameFromFullName(name: string | undefined | null): string {
  const trimmed = (name || "").trim();
  if (!trimmed) return "";
  return trimmed.split(/\s+/)[0]?.slice(0, 80) || "";
}

export function consentTimestamp(now = new Date()): string {
  return now.toISOString();
}

export async function upsertEmailSubscriber(input: {
  email: string;
  firstName?: string;
  consentedAt?: string;
}) {
  await getDb()
    .insert(emailSubscribers)
    .values({
      email: input.email,
      firstName: (input.firstName || "").trim().slice(0, 80),
      consentedAt: input.consentedAt || consentTimestamp(),
    })
    .onConflictDoNothing();
}
