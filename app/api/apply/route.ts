import { getDb } from "@/db";
import { applications } from "@/db/schema";
import { applyParticipation, applyRoles, mapCommunityApply } from "@/lib/apply";
import { z } from "zod";

const legacySchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254).transform((v) => v.toLowerCase()),
  neighborhood: z.string().trim().min(1).max(120),
  meals: z.enum(["3–5", "6–10", "11–15", "Not sure"]),
  dinners: z.enum(["Yes", "Maybe", "No"]),
  interest: z.enum(["Meals and community", "Meals only", "Community only", "Chef or collaborator"]),
  consent: z.literal(true),
  reason: z.string().trim().min(1).max(1000),
  availability: z.string().trim().max(180).optional(),
  costSharing: z.enum(["Yes", "I'd like to learn more"]),
  website: z.string().max(0).optional(),
});

const communitySchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254).transform((v) => v.toLowerCase()),
  neighborhood: z.string().trim().min(1).max(120),
  role: z.enum(applyRoles),
  participation: z.array(z.enum(applyParticipation)).min(1),
  reason: z.string().trim().min(1).max(800),
  consent: z.literal(true),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 5000) return Response.json({ error: "Request too large." }, { status: 413 });
    const payload = JSON.parse(raw);
    const community = communitySchema.safeParse(payload);
    if (community.success) {
      await getDb()
        .insert(applications)
        .values({
          name: community.data.name,
          email: community.data.email,
          neighborhood: community.data.neighborhood,
          ...mapCommunityApply(community.data),
        })
        .onConflictDoNothing();
      return Response.json({ ok: true });
    }

    const legacy = legacySchema.safeParse(payload);
    if (!legacy.success) {
      return Response.json({ error: "Please check the required fields and try again." }, { status: 400 });
    }

    const values = {
      name: legacy.data.name,
      email: legacy.data.email,
      neighborhood: legacy.data.neighborhood,
      meals: legacy.data.meals,
      dinners: legacy.data.dinners,
      interest: legacy.data.interest,
      reason: legacy.data.reason,
      availability: legacy.data.availability || "",
      costSharing: legacy.data.costSharing,
    };

    await getDb().insert(applications).values(values).onConflictDoNothing();
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "We couldn't save your request. Please try again shortly." }, { status: 500 });
  }
}
