// @ts-check
import { base } from "@me/paths";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://beesho.net",
  base,
  trailingSlash: "always",
  vite: { plugins: [tailwindcss()] },
});
