import { env } from "cloudflare:workers";

type RuntimeEnvName =
  | "RESEND_API_KEY"
  | "NOTIFICATION_EMAIL"
  | "NOTIFICATION_FROM_EMAIL"
  | "ADMIN_EXPORT_TOKEN";

export function readRuntimeEnv(name: RuntimeEnvName): string {
  const fromWorker = env[name];
  if (typeof fromWorker === "string" && fromWorker.trim()) return fromWorker.trim();
  const fromProcess = process.env[name];
  if (typeof fromProcess === "string" && fromProcess.trim()) return fromProcess.trim();
  return "";
}
