import { getVercelEnv } from "opennextjs/cloudflare";

const env = getVercelEnv(process.env.NODE_ENV === "production" ? "production" : "preview");

export default {
  openNext: {
    experimental: {
      images: {
        sharps: false,
      },
    },
    serverless: true,
  },
  env,
};
