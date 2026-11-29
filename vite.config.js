import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import flowbiteReact from "flowbite-react/plugin/vite";

export default defineConfig({
  plugins: [react(), flowbiteReact()],

  server: {
    host: "0.0.0.0",
    port: 5173,

    proxy: {
      "/path": {
        target: "https://localhost:5000",
        changeOrigin: true,
        secure: false,
        rewrite: (p) => p.replace(/^\/path/, ""),
      },
      "/uploads": {
        target: "https://localhost:5000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
