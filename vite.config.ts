// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { readFile } from "node:fs/promises";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { Plugin } from "vite";

type AssetPointer = {
  url?: string;
  original_filename?: string;
  [key: string]: unknown;
};

// Lovable serves these paths in preview, but external hosts do not. At build time,
// turn each pointer into a normal bundled asset so the same site works anywhere.
function selfHostLovableAssets(): Plugin {
  return {
    name: "self-host-lovable-assets",
    apply: "build",
    enforce: "pre",
    async load(id) {
      const filePath = id.split("?", 1)[0];
      if (!filePath?.endsWith(".asset.json")) return null;

      const pointer = JSON.parse(await readFile(filePath, "utf8")) as AssetPointer;
      if (!pointer.url?.startsWith("/__l5e/assets-v1/")) return null;

      const response = await fetch(`https://pharma-evolution.lovable.app${pointer.url}`);
      if (!response.ok) {
        throw new Error(`Could not download ${pointer.url} for the self-hosted build (${response.status}).`);
      }

      const referenceId = this.emitFile({
        type: "asset",
        name: pointer.original_filename ?? pointer.url.split("/").pop() ?? "asset",
        source: new Uint8Array(await response.arrayBuffer()),
      });
      const url = `/${this.getFileName(referenceId)}`;

      // Return JSON so Vite's normal JSON plugin still creates the module.
      return JSON.stringify({ ...pointer, url });
    },
  };
}

export default defineConfig({
  vite: {
    plugins: [selfHostLovableAssets()],
  },
  // Hostinger Web Apps run a Node.js server from .output/server/index.mjs.
  // Lovable keeps its own publishing target inside the preview/build environment.
  nitro: {
    preset: "node-server",
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
