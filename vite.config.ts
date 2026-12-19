import { defineConfig, loadEnv, type Plugin } from "vite";
import fs from "fs";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// Adds every active product page to sitemap.xml at build time, so search engines find them.
// If the store cannot be reached the build continues with the fixed pages only.
const productSitemap = (mode: string): Plugin => {
  let outDir = "dist";
  return {
    name: "product-sitemap",
    apply: "build",
    configResolved(config) { outDir = path.resolve(config.root, config.build.outDir); },
    async closeBundle() {
      try {
        const env = loadEnv(mode, process.cwd(), "VITE_");
        const res = await fetch(`${env.VITE_SUPABASE_URL}/rest/v1/products?select=slug&is_active=eq.true`, {
          headers: { apikey: env.VITE_SUPABASE_PUBLISHABLE_KEY },
          signal: AbortSignal.timeout(10_000),
        });
        if (!res.ok) throw new Error(`status ${res.status}`);
        const products: { slug: string }[] = await res.json();
        const file = path.join(outDir, "sitemap.xml");
        const urls = products.map(p => `  <url><loc>https://www.seoulonskin.shop/products/${encodeURIComponent(p.slug)}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>\n`).join("");
        fs.writeFileSync(file, fs.readFileSync(file, "utf8").replace("</urlset>", `${urls}</urlset>`));
      } catch (e) {
        console.warn("[product-sitemap] products were not added:", e);
      }
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), productSitemap(mode), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
