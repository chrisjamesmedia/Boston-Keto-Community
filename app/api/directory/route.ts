import { getDb } from "@/db";
import { directorySubmissions } from "@/db/schema";
import { directorySubmissionSchema } from "@/lib/submissions";

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 7000) return Response.json({ error: "Request too large." }, { status: 413 });
    const parsed = directorySubmissionSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) return Response.json({ error: "Please check the required fields and try again." }, { status: 400 });
    const { name, email, listingName, kind, category, location, url, focus, notes } = parsed.data;
    await getDb().insert(directorySubmissions).values({
      name,
      email,
      listingName,
      kind,
      category,
      location,
      url: url || "",
      focus,
      notes: notes || "",
      status: "community-suggested",
    });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "We couldn't save your suggestion. Please try again shortly." }, { status: 500 });
  }
}
