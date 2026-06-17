// robots.txt: permite todo salvo /tablero (privado), y apunta al sitemap.
// Refuerza el noindex del tablero a nivel de rastreo.
const base = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/tablero" },
    sitemap: `${base}/sitemap.xml`,
  };
}
