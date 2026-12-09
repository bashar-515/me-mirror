// @ts-check
import { base, outDir } from "@me/paths";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  base,
  outDir,
  vite: {
    build: { emptyOutDir: false },
    plugins: [tailwindcss()],
  },
});
