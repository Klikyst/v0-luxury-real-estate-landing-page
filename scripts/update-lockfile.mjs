import { execSync } from "child_process";
try {
  execSync("pnpm install --no-frozen-lockfile", { stdio: "inherit", cwd: process.cwd() });
  console.log("Lockfile updated successfully.");
} catch (e) {
  console.error("Failed to update lockfile:", e.message);
  process.exit(1);
}
