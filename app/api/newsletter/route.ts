import { consentTimestamp, upsertEmailSubscriber } from "@/lib/email-list";
import { notifyOrganizer } from "@/lib/notify";
import { z } from "zod";

const schema = z.object({
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  firstName: z.string().trim().max(80).optional(),
  consent: z.literal(true),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 2000) return Response.json({ error: "Request too large." }, { status: 413 });
    const parsed = schema.safeParse(JSON.parse(raw));
    if (!parsed.success) return Response.json({ error: "Please check the required fields and try again." }, { status: 400 });

    const firstName = parsed.data.firstName || "";
    await upsertEmailSubscriber({
      email: parsed.data.email,
      firstName,
      consentedAt: consentTimestamp(),
    });

    await notifyOrganizer({
      subject: "New Boston Keto Community email list signup",
      text: [
        "Someone joined the Boston Keto Community email list.",
        `Name: ${firstName || "(not given)"}`,
        `Email: ${parsed.data.email}`,
      ].join("\n"),
    });

    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "We couldn't save your signup. Please try again shortly." }, { status: 500 });
  }
}
