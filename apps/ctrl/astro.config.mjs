// @ts-check
import sitemap from "@astrojs/sitemap";
import { baseWithTrailingSlash, site } from "@me/paths";
import fonts from "@me/theme/fonts";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site,
  base: baseWithTrailingSlash,
  trailingSlash: "always",
  vite: { plugins: [tailwindcss()] },
  integrations: [sitemap()],
  fonts,
});
