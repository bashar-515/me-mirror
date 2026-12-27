// @ts-check
import { cp } from "node:fs/promises";
import sitemap from "@astrojs/sitemap";
import svelte from "@astrojs/svelte";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://beesho.net",
  outDir: "../dist",
  trailingSlash: "always",
  vite: { plugins: [tailwindcss()] },
  integrations: [
    {
      name: "copy-media",
      hooks: {
        "astro:config:setup": async () => {
          await cp("src/assets/illustrations/svg", "public", {
            recursive: true,
          });

          await cp("src/assets/photos/jpg", "public", { recursive: true });
          await cp("src/assets/videos/mp4", "public", { recursive: true });
        },
      },
    },
    sitemap(),
    svelte(),
  ],
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Pinyon Script",
      cssVariable: "--font-pinyon-script",
      fallbacks: ["cursive"],
    },
  ],
});
