import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },

  plugins: [react()].filter(Boolean),

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  build: {
    // Inline assets smaller than 4 kB as base64 (default is 4096)
    assetsInlineLimit: 4096,

    // Minify with esbuild (fastest, good enough for prod)
    minify: "esbuild",

    // Emit sourcemaps only in dev/staging, not production
    sourcemap: mode !== "production",

    rollupOptions: {
      output: {
        // Split vendor code into cacheable chunks
        manualChunks: (id) => {
          // React core
          if (id.includes("node_modules/react") ||
            id.includes("node_modules/react-dom") ||
            id.includes("node_modules/react-router")) {
            return "vendor-react";
          }
          // Radix UI (shadcn peer dep — can be large)
          if (id.includes("node_modules/@radix-ui")) {
            return "vendor-radix";
          }
          // Framer Motion — isolate because it's heavy (~140 kB)
          if (id.includes("node_modules/framer-motion")) {
            return "vendor-motion";
          }
          // Lucide icons
          if (id.includes("node_modules/lucide-react")) {
            return "vendor-icons";
          }
          // Everything else in node_modules → shared vendor chunk
          if (id.includes("node_modules")) {
            return "vendor-misc";
          }
        },

        // Predictable file naming for long-term caching
        chunkFileNames: "assets/js/[name]-[hash].js",
        entryFileNames: "assets/js/[name]-[hash].js",
        assetFileNames: "assets/[ext]/[name]-[hash].[ext]",
      },
    },

    // Silence the warning now that chunks are properly split
    chunkSizeWarningLimit: 1000,
  },

  // Dependency pre-bundling hints — speeds up cold dev server start
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-router-dom",
      "lucide-react",
      "clsx",
      "tailwind-merge",
      "class-variance-authority",
    ],
  },
}));