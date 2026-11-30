import { defineConfig } from "vite";

export default defineConfig({
  server: {
    port: 5173,
    // Permite importar ../shared/types.ts desde el cliente
    fs: { allow: [".."] },
    // Redirige /api al servidor Express: no hacen falta CORS en desarrollo
    proxy: { "/api": "http://localhost:3001" },
  },
});
