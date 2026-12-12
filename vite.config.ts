// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// STATIC_SITE=1 renders the landing to plain HTML in dist/client (no server needed),
// for Railway Websites. Without it the build is the usual one (Nitro server in .output).
const staticSite = process.env.STATIC_SITE === "1";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(staticSite && { prerender: { enabled: true, crawlLinks: true } }),
  },
  ...(staticSite && {
    nitro: false,
    // The prerender step boots a local preview server; IPv4 works on every build host.
    vite: { preview: { host: "127.0.0.1" } },
  }),
});
