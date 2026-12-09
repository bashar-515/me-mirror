import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../..", import.meta.url));
const [, ...rest] = relative(root, process.cwd()).split(sep);
const path = rest.join("/");

export const base = path ? `/${path}/` : "/";
export const outDir = join(root, "dist", path);
