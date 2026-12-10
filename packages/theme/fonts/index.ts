import { fontProviders } from "astro/config";

export default [
  {
    provider: fontProviders.google(),
    name: "Pinyon Script",
    cssVariable: "--font-pinyon-script",
    fallbacks: ["cursive"],
  },
];
