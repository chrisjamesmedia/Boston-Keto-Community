import { getDb } from "@/db";
import { eventSubmissions } from "@/db/schema";
import { eventSubmissionSchema } from "@/lib/submissions";

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 7000) return Response.json({ error: "Request too large." }, { status: 413 });
    const parsed = eventSubmissionSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) return Response.json({ error: "Please check the required fields and try again." }, { status: 400 });
    const { name, email, title, host, format, startsAt, location, url, details } = parsed.data;
    await getDb().insert(eventSubmissions).values({
      name,
      email,
      title,
      host,
      format,
      startsAt: startsAt || "",
      location,
      url: url || "",
      details,
      status: "pending",
    });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "We couldn't save your event. Please try again shortly." }, { status: 500 });
  }
}
