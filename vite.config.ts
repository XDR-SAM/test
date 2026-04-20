// Configured for Vercel deployment.
// - cloudflare: false  → disables the default Cloudflare Workers plugin
// - tanstackStart.server.preset: "vercel" → tells Nitro to output a Vercel serverless bundle
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  cloudflare: false,
  tanstackStart: {
    server: {
      preset: "vercel",
    },
  },
});
