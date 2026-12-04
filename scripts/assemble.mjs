import { cpSync, existsSync, readdirSync, rmSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
cpSync("site/dist", "dist", { recursive: true });

if (existsSync("apps")) {
  for (const app of readdirSync("apps", { withFileTypes: true })) {
    if (app.isDirectory()) {
      cpSync(`apps/${app.name}/dist`, `dist/${app.name}`, { recursive: true });
    }
  }
}
