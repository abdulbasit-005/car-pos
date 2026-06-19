import { existsSync } from "fs";
import { execSync } from "child_process";
import path from "path";

const dbPath = path.join(process.cwd(), "prisma", "dev.db");

if (!existsSync(dbPath)) {
  console.log("First run: creating local SQLite database...");
  execSync("npx prisma db push", { stdio: "inherit" });
  execSync("npx tsx prisma/seed.ts", { stdio: "inherit" });
  console.log("Database ready.\n");
}
