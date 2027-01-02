import { desc, inArray } from "drizzle-orm";
import { getD1, getDb } from "@/db";
import {
  applications,
  contactMessages,
  directorySubmissions,
  emailSubscribers,
  eventSubmissions,
  waitlist,
} from "@/db/schema";
import { sql } from "@/lib/pg";

export async function insertEmailSubscriber(input: {
  email: string;
  firstName: string;
  consentedAt: string;
}) {
  if (await getD1()) {
    await getDb()
      .insert(emailSubscribers)
      .values({
        email: input.email,
        firstName: input.firstName,
        consentedAt: input.consentedAt,
      })
      .onConflictDoNothing();
    return;
  }
  await sql(
    `insert into email_subscribers (email, first_name, consented_at)
     values ($1, $2, $3)
     on conflict (email) do nothing`,
    [input.email, input.firstName, input.consentedAt],
  );
}

export async function insertApplication(values: {
  name: string;
  email: string;
  neighborhood: string;
  meals: string;
  dinners: string;
  interest: string;
  reason: string;
  availability: string;
  costSharing: string;
}) {
  if (await getD1()) {
    await getDb().insert(applications).values(values).onConflictDoNothing();
    return;
  }
  await sql(
    `insert into applications
      (name, email, neighborhood, meals, dinners, interest, reason, availability, cost_sharing)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     on conflict (email) do nothing`,
    [
      values.name,
      values.email,
      values.neighborhood,
      values.meals,
      values.dinners,
      values.interest,
      values.reason,
      values.availability,
      values.costSharing,
    ],
  );
}

export async function insertContactMessage(input: {
  name: string;
  email: string;
  message: string;
  kind: string;
}) {
  if (await getD1()) {
    await getDb().insert(contactMessages).values(input);
    return;
  }
  await sql(
    `insert into contact_messages (name, email, message, kind) values ($1, $2, $3, $4)`,
    [input.name, input.email, input.message, input.kind],
  );
}

export async function insertWaitlist(input: {
  name: string;
  email: string;
  neighborhood: string;
  meals: string;
  dinners: string;
  interest: string;
}) {
  if (await getD1()) {
    await getDb().insert(waitlist).values(input).onConflictDoNothing();
    return;
  }
  await sql(
    `insert into waitlist (name, email, neighborhood, meals, dinners, interest)
     values ($1, $2, $3, $4, $5, $6)
     on conflict (email) do nothing`,
    [input.name, input.email, input.neighborhood, input.meals, input.dinners, input.interest],
  );
}

export async function insertEventSubmission(input: {
  name: string;
  email: string;
  title: string;
  host: string;
  format: string;
  startsAt: string;
  location: string;
  url: string;
  details: string;
}) {
  if (await getD1()) {
    await getDb().insert(eventSubmissions).values({ ...input, status: "pending" });
    return;
  }
  await sql(
    `insert into event_submissions
      (name, email, title, host, format, starts_at, location, url, details, status)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'pending')`,
    [
      input.name,
      input.email,
      input.title,
      input.host,
      input.format,
      input.startsAt,
      input.location,
      input.url,
      input.details,
    ],
  );
}

export async function insertDirectorySubmission(input: {
  name: string;
  email: string;
  listingName: string;
  kind: string;
  category: string;
  location: string;
  url: string;
  focus: string;
  notes: string;
}) {
  if (await getD1()) {
    await getDb().insert(directorySubmissions).values({
      ...input,
      status: "community-suggested",
    });
    return;
  }
  await sql(
    `insert into directory_submissions
      (name, email, listing_name, kind, category, location, url, focus, notes, status)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'community-suggested')`,
    [
      input.name,
      input.email,
      input.listingName,
      input.kind,
      input.category,
      input.location,
      input.url,
      input.focus,
      input.notes,
    ],
  );
}

export async function listEmailSubscribers() {
  if (await getD1()) {
    return getDb().select().from(emailSubscribers).orderBy(desc(emailSubscribers.createdAt));
  }
  return sql<{
    id: number;
    email: string;
    first_name: string;
    consented_at: string;
    created_at: string;
  }>(`select id, email, first_name, consented_at, created_at from email_subscribers order by created_at desc`);
}

export async function listApplications() {
  if (await getD1()) {
    return getDb().select().from(applications).orderBy(desc(applications.createdAt));
  }
  return sql<{
    id: number;
    name: string;
    email: string;
    neighborhood: string;
    meals: string;
    dinners: string;
    interest: string;
    reason: string;
    availability: string;
    cost_sharing: string;
    created_at: string;
  }>(
    `select id, name, email, neighborhood, meals, dinners, interest, reason, availability, cost_sharing, created_at
     from applications order by created_at desc`,
  );
}

export async function listCoachingMessages() {
  if (await getD1()) {
    return getDb()
      .select()
      .from(contactMessages)
      .where(inArray(contactMessages.kind, ["coaching", "meals"]))
      .orderBy(desc(contactMessages.createdAt));
  }
  return sql<{
    id: number;
    name: string;
    email: string;
    kind: string;
    message: string;
    created_at: string;
  }>(
    `select id, name, email, kind, message, created_at
     from contact_messages where kind IN ($1, $2) order by created_at desc`,
    ["coaching", "meals"],
  );
}
