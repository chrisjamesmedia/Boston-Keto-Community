import { insertContactMessage } from "@/lib/data";
import { clip, notifyOrganizer } from "@/lib/notify";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  location: z.string().trim().min(1).max(160),
  dietaryNeeds: z.string().trim().min(1).max(1200),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 7000) return Response.json({ error: "Request too large." }, { status: 413 });
    const parsed = schema.safeParse(JSON.parse(raw));
    if (!parsed.success) return Response.json({ error: "Please check the required fields and try again." }, { status: 400 });

    const { name, email, location, dietaryNeeds } = parsed.data;
    const message = [
      "[Custom Keto Meal Service]",
      `Location: ${location}`,
      `Dietary goals & meal needs: ${dietaryNeeds}`,
    ].join("\n");

    await insertContactMessage({
      name,
      email,
      message,
      kind: "meals",
    });

    await notifyOrganizer({
      subject: "New Boston Keto Community custom keto meal inquiry",
      text: [
        "[Custom Keto Meal Service]",
        `Name: ${name}`,
        `Email: ${email}`,
        `Location: ${location}`,
        `Dietary goals & meal needs: ${clip(dietaryNeeds, 1200)}`,
      ].join("\n"),
    });

    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "We couldn't save your request. Please try again shortly." }, { status: 500 });
  }
}
