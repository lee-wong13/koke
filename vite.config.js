import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? "/koke/" : "/",
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url)),
        signup: fileURLToPath(new URL("./pages/auth/signup.html", import.meta.url)),
      },
    },
  },
}));
