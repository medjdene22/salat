import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import { resolve } from "node:path";

////y_naVzXnyZ8kH4VzR8sz
// //i.medjdene@charikatec.com
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    TanStackRouterVite({ autoCodeSplitting: true }),
    viteReact(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "favicon.svg",
        "favicon.ico",
        "fallback.jpg",
        "robots.txt",
      ],
      manifest: {
        short_name: "Fibladi salat",
        name: "Fibladi salat",
        description:
          "Consultez les horaires de prière précis pour votre ville chaque jour. Suivez les heures de Fajr, Dhuhr, Asr, Maghrib et Isha facilement",

        icons: [
          {
            src: "icons/icon-48x48.png",
            sizes: "48x48",
            type: "image/png",
          },
          {
            src: "icons/icon-72x72.png",
            sizes: "72x72",
            type: "image/png",
          },
          {
            src: "icons/icon-96x96.png",
            sizes: "96x96",
            type: "image/png",
          },
          {
            src: "icons/icon-128x128.png",
            sizes: "128x128",
            type: "image/png",
          },
          {
            src: "icons/icon-144x144.png",
            sizes: "144x144",
            type: "image/png",
          },
          {
            src: "icons/icon-152x152.png",
            sizes: "152x152",
            type: "image/png",
          },
          {
            src: "icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "icons/icon-256x256.png",
            sizes: "256x256",
            type: "image/png",
          },
          {
            src: "icons/icon-384x384.png",
            sizes: "384x384",
            type: "image/png",
          },
          {
            src: "icons/icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
        start_url: ".",
        display: "standalone",
        theme_color: "#238c00",
        background_color: "#238c00",
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,json}"],
        navigateFallbackDenylist: [/^\/s@/, /^\/app/, /^\/ads.txt/], // 👈 exclude /s@ from SPA fallback
        runtimeCaching: [
          {
            urlPattern: ({ url }) =>
              url.origin === self.location.origin &&
              url.pathname.startsWith("/assets"),
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "assets-cache",
              expiration: {
                maxEntries: 300,
                maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
              },
            },
          },
          {
            // Matches https://*.fibladi.com/*
            urlPattern: /^https:\/\/([a-z0-9-]+\.)?aladhan\.com\//,
            handler: "CacheFirst",
            options: {
              cacheName: "adan-cache",
              expiration: {
                maxEntries: 500,
                maxAgeSeconds: 60 * 60 * 30, // 1 day
              },
              cacheableResponse: {
                statuses: [0, 200, 201, 202, 203, 301, 302, 303, 304],
              },
            },
          },
          {
            // Matches https://*.fibladi.com/*
            urlPattern: /^https:\/\/betaapiana\.fibladi\.com\//,
            handler: "CacheFirst",
            options: {
              cacheName: "adan-cache",
              expiration: {
                maxEntries: 500,
                maxAgeSeconds: 60 * 60 * 30, // 1 day
              },
              cacheableResponse: {
                statuses: [0, 200, 201, 202, 203, 301, 302, 303, 304],
              },
            },
          },
          {
            // Matches https://*.fibladi.com/*
            urlPattern: /^https:\/\/([a-z0-9-]+\.)?fibladi\.com\//,
            handler: "NetworkFirst",
            options: {
              cacheName: "fibladi-cache",
              networkTimeoutSeconds: 10,
              expiration: {
                maxEntries: 350,
                maxAgeSeconds: 60 * 60 * 24 * 30, // 1 week
              },
              cacheableResponse: {
                statuses: [0, 200, 201, 202, 203],
              },
            },
          },
        ],
      },
    }),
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
  build: {
    // outDir: "../build",
    // emptyOutDir: true,
  },
  server: {
    host: true, // allows external access
    allowedHosts: ["salat.fibladi.com"], // add your domain here
  },
});
