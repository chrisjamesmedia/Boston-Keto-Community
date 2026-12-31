import { z } from "zod";

export const eventSubmissionSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  title: z.string().trim().min(1).max(160),
  host: z.string().trim().min(1).max(120),
  format: z.enum(["In-person", "Online", "Hybrid"]),
  startsAt: z.string().trim().max(40).optional(),
  location: z.string().trim().min(1).max(160),
  url: z.string().trim().url().max(300).optional().or(z.literal("")),
  details: z.string().trim().min(1).max(1500),
  consent: z.boolean().optional(),
  website: z.string().max(0).optional(),
});

export const directorySubmissionSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  listingName: z.string().trim().min(1).max(160),
  kind: z.enum(["provider", "meal"]),
  category: z.enum(["Clinicians", "Dietitians", "Coaches", "Community Resources", "Meal Providers", "Meal provider"]),
  location: z.string().trim().min(1).max(160),
  url: z.string().trim().url().max(300).optional().or(z.literal("")),
  focus: z.string().trim().min(1).max(500),
  notes: z.string().trim().max(1500).optional(),
  consent: z.boolean().optional(),
  website: z.string().max(0).optional(),
});
