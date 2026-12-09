import { relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const [, ...rest] = relative(
  fileURLToPath(new URL("../..", import.meta.url)),
  process.cwd(),
).split(sep);

const path = rest.join("/");

export const base = path ? `/${path}/` : "/";
export const site = "https://beesho.net";
