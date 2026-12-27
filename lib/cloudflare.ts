import { env } from "cloudflare:workers";

export async function readCloudflareEnv(): Promise<Cloudflare.Env | null> {
  return env ?? null;
}
