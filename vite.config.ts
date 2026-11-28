import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom"],
          "vendor-router": ["@tanstack/react-router"],
          "vendor-motion": ["framer-motion"],
        },
      },
    },
  },
  server: {
    allowedHosts: true,
    watch: {
      ignored: ["**/tmp/**"],
    },
  },
});
