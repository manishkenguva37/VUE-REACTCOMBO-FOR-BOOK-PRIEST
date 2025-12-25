import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue2";
import path from "path";
import dotenv from "dotenv";
dotenv.config();

const theme = process.env.VITE_VUE_APP_THEME || "theme1";
const themeRelativePath = `artiqui/assets/sass/themes/${theme}`;

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "${themeRelativePath}";`,
      },
    },
  },
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/web-component.js"),
      name: "BookPriest",
      fileName: () => `book-priest.${theme}.umd.js`,
      formats: ["umd"],
    },
    rollupOptions: {
      external: ["vue"],
      output: {
        globals: {
          vue: "Vue",
        },
      },
    },
  },
  server: {
    port: 5173,
  },
});




























// import { defineConfig } from "vite";
// import vue from "@vitejs/plugin-vue2";
// import path from "path";
// import dotenv from "dotenv";

// dotenv.config();

// const theme = process.env.VITE_VUE_APP_THEME || "theme1";
// console.log("✅ Building Book-Priest with theme:", theme);

// const themeRelativePath = `artiqui/assets/sass/themes/${theme}`;

// export default defineConfig({
//   plugins: [vue()],
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src"),
//     },
//   },
//   css: {
//     preprocessorOptions: {
//       scss: {
//         additionalData: `@import "${themeRelativePath}";`, // dynamic theme import
//       },
//     },
//   },
//   build: {
//     outDir: path.resolve(__dirname, "dist"),
//     lib: {
//       entry: path.resolve(__dirname, "src/web-component.js"), // Web Component entry
//       name: "BookPriest",                                     // global variable name for UMD
//       fileName: () => `book-priest.${theme}.umd.js`,          // include theme in filename
//       formats: ["umd"],                                       // build as UMD only
//     },
//     rollupOptions: {
//       // Vue is external — host app provides Vue
//       external: ["vue"],
//       output: {
//         globals: {
//           vue: "Vue",
//         },
//         assetFileNames: "assets/[name].[ext]", // keep CSS/images organized
//       },
//     },
//   },
//   server: {
//     port: 5173, // development server port
//   },
// });






















// import { defineConfig } from "vite";
// import vue from "@vitejs/plugin-vue2";
// import path from "path";
// import dotenv from "dotenv";

// dotenv.config();

// const theme = process.env.VITE_VUE_APP_THEME || "theme1";
// console.log("✅ Building Book-Priest with theme:", theme);

// const themeRelativePath = `artiqui/assets/sass/themes/${theme}`;

// export default defineConfig({
//   plugins: [vue()],
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src"),
//     },
//   },
//   css: {
//     preprocessorOptions: {
//       scss: {
//         additionalData: `@import "${themeRelativePath}";`
//       }
//     }
//   },
//   build: {
//     lib: {
//       entry: path.resolve(__dirname, "src/web-component.js"),
//       name: "BookPriest",
//       fileName: () => `book-priest.${theme}.umd.js`,
//       formats: ["umd"]
//     },
//     rollupOptions: {
//       external: ["vue"],
//       output: {
//         globals: {
//           vue: "Vue"
//         }
//       }
//     }
//   }
// });























// import { defineConfig } from "vite";
// import vue from "@vitejs/plugin-vue2";
// import path from "path";
// import dotenv from "dotenv";
// dotenv.config();

// const theme = process.env.VITE_VUE_APP_THEME || "theme1";
// console.log("✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅");
// console.log(`✅ Using  theme: ${theme} ✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅`);
// console.log("✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅");

// const themeRelativePath = `artiqui/assets/sass/themes/${theme}`;

// const x = `@import "${themeRelativePath}";`;
// console.log(x);

// export default defineConfig({
//   plugins: [vue()],
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src"),
//     },
//   },
//   // css: {
//   //   preprocessorOptions: {
//   //     // scss: {
//   //     //   additionalData: `
//   //     //     @import "artiqui/src/assets/sass/themes/${process.env.VITE_VUE_APP_THEME}";
//   //     //   `
//   //     // }
//   //     scss: {
//   //       additionalData: `$theme: "${process.env.VITE_VUE_APP_THEME || 'theme1'}";`
//   //    }
//   //   }
//   // }
//   css: {
//     preprocessorOptions: {
//       scss: {
//         additionalData: `@import "${themeRelativePath}";`,
//       },
//     },
//   },
//   server: {
//     port: 5173, // Change this to your desired port
//   },
// });
