import { getDb } from "@/db";
import { contactMessages } from "@/db/schema";
import { consentTimestamp, firstNameFromFullName, upsertEmailSubscriber } from "@/lib/email-list";
import { clip, notifyOrganizer } from "@/lib/notify";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  format: z.enum(["Greater Boston", "Online"]),
  help: z.string().trim().min(1).max(1200),
  consent: z.literal(true),
  joinEmailList: z.boolean().optional(),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 7000) return Response.json({ error: "Request too large." }, { status: 413 });
    const parsed = schema.safeParse(JSON.parse(raw));
    if (!parsed.success) return Response.json({ error: "Please check the required fields and try again." }, { status: 400 });

    const { name, email, format, help, joinEmailList } = parsed.data;
    const message = ["Coaching intro request", `Location / format: ${format}`, `Looking for help with: ${help}`].join("\n");

    await getDb().insert(contactMessages).values({
      name,
      email,
      message,
      kind: "coaching",
    });

    if (joinEmailList) {
      await upsertEmailSubscriber({
        email,
        firstName: firstNameFromFullName(name),
        consentedAt: consentTimestamp(),
      });
    }

    await notifyOrganizer({
      subject: "New Boston Keto Community coaching intro request",
      text: [
        "Someone requested a coaching intro call.",
        `Name: ${name}`,
        `Email: ${email}`,
        `Location / format: ${format}`,
        `Email list: ${joinEmailList ? "yes" : "no"}`,
        `Looking for help with: ${clip(help)}`,
      ].join("\n"),
    });

    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "We couldn't save your request. Please try again shortly." }, { status: 500 });
  }
}
