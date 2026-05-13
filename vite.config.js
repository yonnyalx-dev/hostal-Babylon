import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: false,
    // Escucha en todas las interfaces: localhost, 127.0.0.1 y red local (evita fallos raros con algunos navegadores)
    host: true,
    open: false,
  },
  preview: {
    port: 4173,
    host: true,
  },
});
