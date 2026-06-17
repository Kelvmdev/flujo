// Mapa del sitio para buscadores. SOLO rutas públicas: /tablero es privado y
// queda fuera (además ya es noindex). URLs absolutas desde NEXT_PUBLIC_SITE_URL.
const base = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: `${base}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/registro`, lastModified, changeFrequency: "yearly", priority: 0.8 },
    { url: `${base}/login`, lastModified, changeFrequency: "yearly", priority: 0.5 },
  ];
}
