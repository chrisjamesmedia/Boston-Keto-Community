import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
export const waitlist = sqliteTable("waitlist", {
  id: integer("id").primaryKey({autoIncrement: true}),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  neighborhood: text("neighborhood").notNull(),
  meals: text("meals").notNull(),
  dinners: text("dinners").notNull(),
  interest: text("interest").notNull(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
export const applications = sqliteTable("applications", {
  id: integer("id").primaryKey({autoIncrement:true}),
  name:text("name").notNull(),
  email:text("email").notNull().unique(),
  neighborhood:text("neighborhood").notNull(),
  meals:text("meals").notNull(),
  dinners:text("dinners").notNull(),
  interest:text("interest").notNull(),
  reason:text("reason").notNull(),
  availability:text("availability").notNull().default(""),
  costSharing:text("cost_sharing").notNull(),
  createdAt:text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
export const contactMessages = sqliteTable("contact_messages",{
 id:integer("id").primaryKey({autoIncrement:true}),
 name:text("name").notNull(),
 email:text("email").notNull(),
 message:text("message").notNull(),
 kind:text("kind").notNull().default("contact"),
 createdAt:text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
export const eventSubmissions = sqliteTable("event_submissions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  title: text("title").notNull(),
  host: text("host").notNull(),
  format: text("format").notNull(),
  startsAt: text("starts_at").notNull().default(""),
  location: text("location").notNull(),
  url: text("url").notNull().default(""),
  details: text("details").notNull(),
  status: text("status").notNull().default("pending"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
export const emailSubscribers = sqliteTable("email_subscribers", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  firstName: text("first_name").notNull().default(""),
  consentedAt: text("consented_at").notNull().default(""),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
export const directorySubmissions = sqliteTable("directory_submissions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  listingName: text("listing_name").notNull(),
  kind: text("kind").notNull(),
  category: text("category").notNull(),
  location: text("location").notNull(),
  url: text("url").notNull().default(""),
  focus: text("focus").notNull(),
  notes: text("notes").notNull().default(""),
  status: text("status").notNull().default("community-suggested"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
