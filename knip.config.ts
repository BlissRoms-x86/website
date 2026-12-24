import type { KnipConfig } from "knip";

// Vinext discovers App Router entrypoints even without the Next.js package.
const config: KnipConfig = {
  entry: ["src/app/**/*.{ts,tsx}", "!src/app/**/_*/**", "next.config.ts"],
  project: ["scripts/**/*.ts", "src/**/*.{ts,tsx,css}", "*.{ts,mts,mjs}"],
  ignoreDependencies: ["next"],
};

export default config;
