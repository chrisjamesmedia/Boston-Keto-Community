import { readCloudflareEnv } from "@/lib/cloudflare";

type RuntimeEnvName =
  | "RESEND_API_KEY"
  | "NOTIFICATION_EMAIL"
  | "NOTIFICATION_FROM_EMAIL"
  | "ADMIN_EXPORT_TOKEN";

export async function readRuntimeEnv(name: RuntimeEnvName): Promise<string> {
  const fromProcess = process.env[name];
  if (typeof fromProcess === "string" && fromProcess.trim()) return fromProcess.trim();
  const workerEnv = await readCloudflareEnv();
  const fromWorker = workerEnv?.[name];
  if (typeof fromWorker === "string" && fromWorker.trim()) return fromWorker.trim();
  return "";
}
