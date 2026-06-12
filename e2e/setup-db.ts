import { execFileSync, execSync } from "child_process";

import { config } from "dotenv";

config({ path: ".env.test", override: true });

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl || !databaseUrl.includes("_test")) {
  throw new Error(
    "Refusing to reset database because DATABASE_URL is not a test database.",
  );
}

const env = { ...process.env, DATABASE_URL: databaseUrl };
const databaseName = new URL(databaseUrl).pathname.replace(/^\//, "");

try {
  execFileSync("createdb", [databaseName], { stdio: "ignore", env });
} catch {
  // The database already exists.
}

execSync("npx prisma migrate reset --force", {
  stdio: "inherit",
  env,
});

execSync("npx prisma db seed", {
  stdio: "inherit",
  env,
});
