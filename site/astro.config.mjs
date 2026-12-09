// @ts-check
import { cp } from "node:fs/promises";
import sitemap from "@astrojs/sitemap";
import { base, site } from "@me/paths";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

const hello = process.env.PORTLESS_URL_HELLO_ME;

// https://astro.build/config
export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
    server: {
      proxy: hello
        ? { "/hello": { target: hello, changeOrigin: true, ws: true } }
        : undefined,
    },
  },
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
    sitemap({
      customSitemaps: [`${site}/hello/sitemap-0.xml`],
    }),
  ],
});
