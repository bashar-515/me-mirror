// @ts-check
import { cp } from "node:fs/promises";
import { base } from "@me/paths";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://beesho.net",
  base,
  vite: { plugins: [tailwindcss()] },
  trailingSlash: "always",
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
