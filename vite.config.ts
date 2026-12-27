import { defineConfig } from "vite";

// Relative base so the same build works at a root custom domain,
// Grok Build hosting, and https://chase226.github.io/tkg-links/.
export default defineConfig({
  base: "./",
});
