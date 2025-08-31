import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";
import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";
import { splitVendorChunkPlugin } from "vite";
import { liveDesigner } from "@pinegrow/vite-plugin";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    port: 5173,
    host: true,
    strictPort: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve("./src/main.js"),
        reward: resolve("./src/reward.js"),
      },
      output: {
        dir: "../django_vue/static/vue/",
        entryFileNames: "[name].js",
      },
    },
  },
  plugins: [
    liveDesigner({
      devServerUrls: {
        /* Please ensure that you update this URL with the actual URL of your app-server. */
        local: "http://127.0.0.1:8000/", // App-server URL
      },
      //...
    }),
    vue(),
    cssInjectedByJsPlugin({ jsAssetsFilterFunction: () => true }),
    splitVendorChunkPlugin(),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
