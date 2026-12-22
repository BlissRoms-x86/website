import type { NextConfig } from "next";

import { redirects } from "./src/config/redirects.ts";

const config: NextConfig = {
  async redirects() {
    return redirects.map((redirect) => ({
      ...redirect,
      permanent: redirect.destination.startsWith("/"),
    }));
  },
};
export default config;
