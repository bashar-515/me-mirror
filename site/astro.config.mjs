// @ts-check
import { readdirSync } from "node:fs";
import { cp } from "node:fs/promises";
import sitemap from "@astrojs/sitemap";
import { baseWithTrailingSlash, site } from "@me/paths";
import fonts from "@me/theme/fonts";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

const origins = readdirSync("../apps", { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .flatMap((app) => {
    const origin = process.env[`PORTLESS_URL_${app.toUpperCase()}_ME`];
    return origin ? [{ app, origin }] : [];
  });

const proxy = ["1", "true"].includes(process.env.PROXY ?? "");

// https://astro.build/config
export default defineConfig({
  site,
  base: baseWithTrailingSlash,
  trailingSlash: "always",
  vite: {
    plugins: [
      tailwindcss(),
      !proxy && {
        name: "redirect-apps",
        configureServer(server) {
          for (const { app, origin } of origins) {
            server.middlewares.use(`/${app}`, (req, res) => {
              res.writeHead(302, { Location: `${origin}${req.originalUrl}` });
              res.end();
            });
          }
        },
      },
    ],
    server: {
      proxy: proxy
        ? Object.fromEntries(
            origins.map(({ app, origin }) => [
              `/${app}`,
              { target: origin, changeOrigin: true, ws: true },
            ]),
          )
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
      customSitemaps: [
        `${site}/art/sitemap-0.xml`,
        `${site}/bpm/sitemap-0.xml`,
        `${site}/ctrl/sitemap-0.xml`,
      ],
    }),
  ],
  fonts,
});
