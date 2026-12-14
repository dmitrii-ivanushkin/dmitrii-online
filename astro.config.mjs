// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Outfit",
      cssVariable: "--font-sans",
    },
    {
      provider: fontProviders.fontsource(),
      name: "Yarndings 12",
      cssVariable: "--font-symbols",
    },
    {
      provider: fontProviders.fontsource(),
      name: "Jersey 25",
      cssVariable: "--font-pixel",
    },
  ],
});
