import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import { resolve } from "node:path";

////y_naVzXnyZ8kH4VzR8sz
// //i.medjdene@charikatec.com
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    TanStackRouterVite({ autoCodeSplitting: true }),
    viteReact(),
    tailwindcss(),
  ],
  test: {
    globals: true,
    environment: "jsdom",
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
<<<<<<< Updated upstream
});
=======
    server: {
        host: true, // allows external access
        allowedHosts: ['salat.fibladi.com'], // add your domain here
    },
})
>>>>>>> Stashed changes
