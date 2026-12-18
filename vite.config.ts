import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import { defineConfig } from "vite";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/collimate-upper-limb/" : "/",
  plugins: [react(), VitePWA({
    registerType: "autoUpdate",
    includeAssets: ["favicon.svg", "icons/icon-192.png", "icons/icon-512.png"],
    manifest: {
      name: "Collimate · Upper & Lower Limb Review",
      short_name: "Collimate",
      lang: "th",
      description: "แฟลชการ์ดทบทวนการจัดท่าเอกซเรย์ Upper & Lower Limb รวม 91 การ์ด",
      theme_color: "#0D1015",
      background_color: "#0D1015",
      display: "standalone",
      scope: "/collimate-upper-limb/",
      start_url: "/collimate-upper-limb/",
      icons: [
        { src: "/collimate-upper-limb/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/collimate-upper-limb/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    },
    workbox: { globPatterns: ["**/*.{js,css,html,svg,png,webp,woff,woff2}"], maximumFileSizeToCacheInBytes: 4_000_000 },
  })],
});
