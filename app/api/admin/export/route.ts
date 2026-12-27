import { desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { applications, contactMessages, emailSubscribers } from "@/db/schema";
import { isExportType, safeEqual, toCsv } from "@/lib/csv";
import { readRuntimeEnv } from "@/lib/env";

function readExportToken(request: Request) {
  const headerToken = request.headers.get("x-admin-export-token")?.trim();
  if (headerToken) return headerToken;

  const authorization = request.headers.get("authorization")?.trim() || "";
  if (authorization.toLowerCase().startsWith("bearer ")) {
    return authorization.slice(7).trim();
  }

  return new URL(request.url).searchParams.get("token")?.trim() || "";
}

export async function GET(request: Request) {
  const configured = readRuntimeEnv("ADMIN_EXPORT_TOKEN");
  if (!configured) {
    return Response.json({ error: "CSV export is not configured." }, { status: 503 });
  }

  const provided = readExportToken(request);
  if (!provided || !safeEqual(provided, configured)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  const type = new URL(request.url).searchParams.get("type");
  if (!isExportType(type)) {
    return Response.json(
      { error: "Choose type=subscribers, type=applications, or type=coaching." },
      { status: 400 },
    );
  }

  try {
    const db = getDb();
    let csv = "";
    let filename = "boston-keto-export.csv";

    if (type === "subscribers") {
      const rows = await db.select().from(emailSubscribers).orderBy(desc(emailSubscribers.createdAt));
      csv = toCsv(
        ["id", "email", "first_name", "consented_at", "created_at"],
        rows.map((row) => ({
          id: row.id,
          email: row.email,
          first_name: row.firstName,
          consented_at: row.consentedAt,
          created_at: row.createdAt,
        })),
      );
      filename = "boston-keto-subscribers.csv";
    } else if (type === "applications") {
      const rows = await db.select().from(applications).orderBy(desc(applications.createdAt));
      csv = toCsv(
        [
          "id",
          "name",
          "email",
          "neighborhood",
          "meals",
          "dinners",
          "interest",
          "reason",
          "availability",
          "cost_sharing",
          "created_at",
        ],
        rows.map((row) => ({
          id: row.id,
          name: row.name,
          email: row.email,
          neighborhood: row.neighborhood,
          meals: row.meals,
          dinners: row.dinners,
          interest: row.interest,
          reason: row.reason,
          availability: row.availability,
          cost_sharing: row.costSharing,
          created_at: row.createdAt,
        })),
      );
      filename = "boston-keto-applications.csv";
    } else {
      const rows = await db
        .select()
        .from(contactMessages)
        .where(eq(contactMessages.kind, "coaching"))
        .orderBy(desc(contactMessages.createdAt));
      csv = toCsv(
        ["id", "name", "email", "kind", "message", "created_at"],
        rows.map((row) => ({
          id: row.id,
          name: row.name,
          email: row.email,
          kind: row.kind,
          message: row.message,
          created_at: row.createdAt,
        })),
      );
      filename = "boston-keto-coaching.csv";
    }

    return new Response(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return Response.json({ error: "We couldn't export that CSV. Please try again shortly." }, { status: 500 });
  }
}
