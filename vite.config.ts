// Plain Vite config (no Lovable). Builds TanStack Start for Cloudflare Workers via Nitro.
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution.
// Never add compression plugins: Cloudflare already compresses at the edge.
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

export default defineConfig({
  resolve: {
    alias: { "@": `${process.cwd()}/src` },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-router", "@tanstack/react-start"],
  },
  plugins: [
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    tanstackStart({ server: { entry: "server" } }),
    nitro({ preset: "cloudflare-module", cloudflare: { deployConfig: true, nodeCompat: true } }),
    viteReact(),
  ],
});
