import tailwindcss from "@tailwindcss/vite";
import vinext from "vinext";
import { defineConfig } from "vite";

// Everyday development uses Node.js; vite.config.ts targets Cloudflare Workers.
export default defineConfig({
  plugins: [tailwindcss(), vinext()],
});
