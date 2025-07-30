import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { VitePWA } from "vite-plugin-pwa";
import svgr from "vite-plugin-svgr";

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react(),
		tailwindcss(),
		tsconfigPaths(),
		svgr(),
		VitePWA({
			registerType: "autoUpdate",
			devOptions: {
				enabled: true,
			},
			includeAssets: ["favicon.ico", "apple-touch-icon.png", "mask-icon.svg"],

			manifest: {
				name: "NeedNet",
				short_name: "NeedNet",
				icons: [
					{
						src: "/pwa-192x192.png",
						sizes: "192x192",
						type: "image/png",
						purpose: "any",
					},
					{
						src: "/pwa-512x512.png",
						sizes: "512x512",
						type: "image/png",
						purpose: "any",
					},
					{
						src: "/pwa-maskable-192x192.png",
						sizes: "192x192",
						type: "image/png",
						purpose: "maskable",
					},
					{
						src: "/pwa-maskable-512x512.png",
						sizes: "512x512",
						type: "image/png",
						purpose: "maskable",
					},
				],
				display_override: ["window-controls-overlay"],
				start_url: "/",
				display: "standalone",
				background_color: "#fafafa",
				theme_color: "#0064d2",
				description:
					"NeedNet is a Progressive Web App that allows Restaurants to create and manage delivery gigs and the rider to accept and complete that gigs.",
			},
		}),
	],
});
