import { getDb } from "@/db";
import { contactMessages } from "@/db/schema";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(1).max(1500),
  consent: z.literal(true),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 7000) return Response.json({ error: "Request too large." }, { status: 413 });
    const parsed = schema.safeParse(JSON.parse(raw));
    if (!parsed.success) return Response.json({ error: "Please check the required fields." }, { status: 400 });
    const { name, email, message } = parsed.data;
    await getDb().insert(contactMessages).values({ name, email, message, kind: "contact" });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "We couldn't save your message. Please try again shortly." }, { status: 500 });
  }
}
