import { execFileSync } from "node:child_process";
import path from "node:path";

export default async function globalSetup() {
  execFileSync("npm", ["run", "prisma:seed"], {
    cwd: path.resolve(__dirname, "../.."),
    stdio: "inherit"
  });
}
