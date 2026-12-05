import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({ plugins:[react(),VitePWA({registerType:'autoUpdate',includeAssets:['favicon.svg'],manifest:{name:'Safe Space Ethiopia',short_name:'Safe Space',theme_color:'#FAF7F2',background_color:'#FAF7F2',display:'standalone',start_url:'/',icons:[]},workbox:{globPatterns:['**/*.{html,js,css,svg,woff2}'],navigateFallbackDenylist:[/^\/report/,/^\/sos/,/^\/staff/]}})], build:{rollupOptions:{output:{manualChunks:{vendor:['react','react-dom','react-router-dom','i18next','react-i18next']}}}} });
