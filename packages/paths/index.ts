import { relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const [, ...rest] = relative(
  fileURLToPath(new URL("../..", import.meta.url)),
  process.cwd(),
).split(sep);

const path = rest.join("/");

export const base: "" | `/${string}` = path ? `/${path}` : "";
export const baseWithTrailingSlash = `${base}/`;

export const site = "https://beesho.net";

export const title = (pathname: string) => {
  const page = pathname.split("/").filter(Boolean).at(-1);
  return page ? `bashar | ${page}` : "bashar | home";
};
