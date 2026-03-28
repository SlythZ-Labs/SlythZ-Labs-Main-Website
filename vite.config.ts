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