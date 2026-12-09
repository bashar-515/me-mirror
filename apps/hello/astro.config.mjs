// @ts-check
import { base, site } from "@me/paths";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  vite: { plugins: [tailwindcss()] },
});
