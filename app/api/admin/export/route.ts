import { listApplications, listCoachingMessages, listEmailSubscribers } from "@/lib/data";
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

function field(row: Record<string, unknown>, camel: string, snake: string) {
  return row[camel] ?? row[snake] ?? "";
}

export async function GET(request: Request) {
  const configured = await readRuntimeEnv("ADMIN_EXPORT_TOKEN");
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
    let csv = "";
    let filename = "boston-keto-export.csv";

    if (type === "subscribers") {
      const rows = await listEmailSubscribers();
      csv = toCsv(
        ["id", "email", "first_name", "consented_at", "created_at"],
        rows.map((row) => {
          const record = row as Record<string, unknown>;
          return {
            id: field(record, "id", "id"),
            email: field(record, "email", "email"),
            first_name: field(record, "firstName", "first_name"),
            consented_at: field(record, "consentedAt", "consented_at"),
            created_at: field(record, "createdAt", "created_at"),
          };
        }),
      );
      filename = "boston-keto-subscribers.csv";
    } else if (type === "applications") {
      const rows = await listApplications();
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
        rows.map((row) => {
          const record = row as Record<string, unknown>;
          return {
            id: field(record, "id", "id"),
            name: field(record, "name", "name"),
            email: field(record, "email", "email"),
            neighborhood: field(record, "neighborhood", "neighborhood"),
            meals: field(record, "meals", "meals"),
            dinners: field(record, "dinners", "dinners"),
            interest: field(record, "interest", "interest"),
            reason: field(record, "reason", "reason"),
            availability: field(record, "availability", "availability"),
            cost_sharing: field(record, "costSharing", "cost_sharing"),
            created_at: field(record, "createdAt", "created_at"),
          };
        }),
      );
      filename = "boston-keto-applications.csv";
    } else {
      const rows = await listCoachingMessages();
      csv = toCsv(
        ["id", "name", "email", "kind", "message", "created_at"],
        rows.map((row) => {
          const record = row as Record<string, unknown>;
          return {
            id: field(record, "id", "id"),
            name: field(record, "name", "name"),
            email: field(record, "email", "email"),
            kind: field(record, "kind", "kind"),
            message: field(record, "message", "message"),
            created_at: field(record, "createdAt", "created_at"),
          };
        }),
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
