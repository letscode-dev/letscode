import { fileURLToPath } from "node:url"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const getPath = (path: string) => fileURLToPath(new URL(path, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": getPath("./src") },
    // У локальной nordmann-ui (npm run ui:local) в node_modules свой React,
    // а два экземпляра React на странице не работают: берём тот, что в приложении
    dedupe: ["react", "react-dom"],
  },
})
