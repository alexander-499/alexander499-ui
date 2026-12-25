import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [
    vue(),
    dts({
      tsconfigPath: "./tsconfig.json",
      entryRoot: "src",
      include: ["src/**/*"],
      processor: "vue",
      cleanVueFileName: true
    })
  ],
  build: {
    lib: {
      entry: {
        index: fileURLToPath(new URL("./src/index.ts", import.meta.url)),
        resolver: fileURLToPath(new URL("./src/resolver.ts", import.meta.url))
      },
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
      cssFileName: "style"
    },
    rolldownOptions: {
      external: ["vue", "vue-router", "@floating-ui/vue", "@lucide/vue", "@vueuse/core"]
    },
    outDir: "dist"
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url))
    }
  }
});