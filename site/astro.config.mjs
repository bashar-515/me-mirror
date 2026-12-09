// @ts-check
import { cp } from "node:fs/promises";
import { base, site } from "@me/paths";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  vite: { plugins: [tailwindcss()] },
  integrations: [
    {
      name: "copy-media",
      hooks: {
        "astro:config:setup": async () => {
          await cp("src/assets/photos/jpg", "public", { recursive: true });
          await cp("src/assets/videos/mp4", "public", { recursive: true });
        },
      },
    },
  ],
});
