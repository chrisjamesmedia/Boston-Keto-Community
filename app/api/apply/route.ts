import { applyParticipation, applyRoles, mapCommunityApply } from "@/lib/apply";
import { insertApplication } from "@/lib/data";
import { consentTimestamp, firstNameFromFullName, upsertEmailSubscriber } from "@/lib/email-list";
import { clip, notifyOrganizer } from "@/lib/notify";
import { z } from "zod";

const joinEmailList = z.boolean().optional();

const dinnerSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254).transform((v) => v.toLowerCase()),
  neighborhood: z.string().trim().min(1).max(120),
  note: z.string().trim().max(800).optional(),
  consent: z.literal(true),
  joinEmailList,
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
  joinEmailList,
  website: z.string().max(0).optional(),
});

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
  joinEmailList,
  website: z.string().max(0).optional(),
});

async function maybeJoinEmailList(opts: {
  join?: boolean;
  email: string;
  name: string;
}) {
  if (!opts.join) return;
  await upsertEmailSubscriber({
    email: opts.email,
    firstName: firstNameFromFullName(opts.name),
    consentedAt: consentTimestamp(),
  });
}

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 5000) return Response.json({ error: "Request too large." }, { status: 413 });
    const payload = JSON.parse(raw);

    const community = communitySchema.safeParse(payload);
    if (community.success) {
      const mapped = mapCommunityApply({
        role: community.data.role,
        participation: community.data.participation,
        reason: community.data.reason,
      });
      await insertApplication({
        name: community.data.name,
        email: community.data.email,
        neighborhood: community.data.neighborhood,
        ...mapped,
      });
      await maybeJoinEmailList({
        join: community.data.joinEmailList,
        email: community.data.email,
        name: community.data.name,
      });
      await notifyOrganizer({
        subject: "New Boston Keto Community application",
        text: [
          "Someone applied to join Boston Keto Community.",
          `Name: ${community.data.name}`,
          `Email: ${community.data.email}`,
          `Location: ${community.data.neighborhood}`,
          `Role: ${community.data.role}`,
          `Participation: ${community.data.participation.join(", ")}`,
          `Email list: ${community.data.joinEmailList ? "yes" : "no"}`,
          `Note: ${clip(community.data.reason)}`,
        ].join("\n"),
      });
      return Response.json({ ok: true });
    }

    const legacy = legacySchema.safeParse(payload);
    if (legacy.success) {
      await insertApplication({
        name: legacy.data.name,
        email: legacy.data.email,
        neighborhood: legacy.data.neighborhood,
        meals: legacy.data.meals,
        dinners: legacy.data.dinners,
        interest: legacy.data.interest,
        reason: legacy.data.reason,
        availability: legacy.data.availability || "",
        costSharing: legacy.data.costSharing,
      });
      await maybeJoinEmailList({
        join: legacy.data.joinEmailList,
        email: legacy.data.email,
        name: legacy.data.name,
      });
      await notifyOrganizer({
        subject: "New Boston Keto Community application",
        text: [
          "Someone applied to join Boston Keto Community.",
          `Name: ${legacy.data.name}`,
          `Email: ${legacy.data.email}`,
          `Location: ${legacy.data.neighborhood}`,
          `Email list: ${legacy.data.joinEmailList ? "yes" : "no"}`,
          `Note: ${clip(legacy.data.reason)}`,
        ].join("\n"),
      });
      return Response.json({ ok: true });
    }

    const dinner = dinnerSchema.safeParse(payload);
    if (!dinner.success) {
      return Response.json({ error: "Please check the required fields and try again." }, { status: 400 });
    }

    const note = dinner.data.note || "Interested in Greater Boston keto community dinners.";
    await insertApplication({
      name: dinner.data.name,
      email: dinner.data.email,
      neighborhood: dinner.data.neighborhood,
      meals: "Not sure",
      dinners: "Yes",
      interest: "Community only",
      reason: note,
      availability: "Community dinners",
      costSharing: "I'd like to learn more",
    });
    await maybeJoinEmailList({
      join: dinner.data.joinEmailList,
      email: dinner.data.email,
      name: dinner.data.name,
    });
    await notifyOrganizer({
      subject: "New Boston Keto Community dinner signup",
      text: [
        "Someone signed up for Boston Keto Community dinners.",
        `Name: ${dinner.data.name}`,
        `Email: ${dinner.data.email}`,
        `Location: ${dinner.data.neighborhood}`,
        `Email list: ${dinner.data.joinEmailList ? "yes" : "no"}`,
        `Note: ${clip(note)}`,
      ].join("\n"),
    });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "We couldn't save your request. Please try again shortly." }, { status: 500 });
  }
}
