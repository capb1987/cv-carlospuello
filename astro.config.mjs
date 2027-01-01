// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "url";

import react from "@astrojs/react";
import cloudflare from "@astrojs/cloudflare";

const srcDir = fileURLToPath(new URL("./src", import.meta.url));

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@/*": srcDir,
      },
    },
  },

  integrations: [react()],
  session: false,
  adapter: cloudflare({ imageService: "compile" }),
});
