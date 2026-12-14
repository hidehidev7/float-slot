import {defineConfig} from "vite";
import vue from "@vitejs/plugin-vue";

const srcDir = "/src/";
console.log(srcDir);

// https://vite.dev/config/
export default defineConfig(({command}) => {
  return {
    base: command === "build" ? "/float-slot/" : "/",
    plugins: [vue()],
    resolve: {
      alias: [
        {
          find: /#vue\/(.*)/,
          replacement: srcDir + "$1.vue",
        },
        {
          find: /#(.*)/,
          replacement: srcDir + "$1.ts",
        },
      ],
    },
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: "serve",
    },
  };
});
