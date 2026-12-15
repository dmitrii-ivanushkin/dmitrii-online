// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  site: "https://dmitrii.online",
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [react({ compiler: true })],
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Outfit",
      cssVariable: "--font-sans",
    },
    {
      provider: fontProviders.fontsource(),
      name: "Yarndings 12 Charted",
      cssVariable: "--font-symbols",
    },
    {
      provider: fontProviders.fontsource(),
      name: "Jersey 25",
      cssVariable: "--font-pixel",
    },
  ],
});
