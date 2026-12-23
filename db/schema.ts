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
 createdAt:text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
