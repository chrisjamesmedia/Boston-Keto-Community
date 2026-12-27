import { spawnSync } from "node:child_process";

const useNext =
  process.env.VERCEL === "1" ||
  Boolean(process.env.VERCEL_ENV) ||
  process.cwd().includes("/vercel/");

const command = useNext
  ? ["npx", "next", "build"]
  : ["node", "scripts/run-framework.mjs", "build"];

const result = spawnSync(command[0], command.slice(1), {
  stdio: "inherit",
  env: useNext ? { ...process.env, NEXT_BUILD: "1" } : process.env,
});
if (result.status !== 0) process.exit(result.status ?? 1);

if (useNext) {
  const migrate = spawnSync("node", ["scripts/migrate.mjs"], { stdio: "inherit", env: process.env });
  process.exit(migrate.status ?? 1);
}
