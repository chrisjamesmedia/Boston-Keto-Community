import { insertWaitlist } from "@/lib/data";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254).transform((v) => v.toLowerCase()),
  neighborhood: z.string().trim().min(1).max(120),
  meals: z.enum(["3–5", "6–10", "11–15", "Not sure"]),
  dinners: z.enum(["Yes", "Maybe", "No"]),
  interest: z.enum(["Meals and community", "Meals only", "Community only", "Chef or collaborator"]),
  consent: z.literal(true),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 5000) return Response.json({ error: "Request too large." }, { status: 413 });
    const parsed = schema.safeParse(JSON.parse(raw));
    if (!parsed.success) return Response.json({ error: "Please check the required fields and try again." }, { status: 400 });
    const { name, email, neighborhood, meals, dinners, interest } = parsed.data;
    await insertWaitlist({ name, email, neighborhood, meals, dinners, interest });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "We couldn't save your request. Please try again shortly." }, { status: 500 });
  }
}
