import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Performance Monitoring has its own HTML file so a shared link shows
      // its own title and description. vercel.json maps the clean URL to it.
      input: ["index.html", "performance-monitoring.html"],
    },
  },
});
