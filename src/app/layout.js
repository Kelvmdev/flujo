import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

// Inter como fuente variable: Next la auto-aloja (sin pedirla a Google en runtime)
// y expone todos los pesos. Usamos font-normal(400)/font-medium(500)/font-semibold(600) en el markup.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Descripción reutilizada en metadata y Open Graph (DRY).
const DESCRIPCION =
  "Gestor de tareas Kanban para organizar tu trabajo y mantenerlo en movimiento.";

export const metadata = {
  // Base para volver absolutas las URLs (OG, icono). En local cae a localhost;
  // en Vercel se define NEXT_PUBLIC_SITE_URL con el dominio real.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  // template: cada página pone solo su nombre y se le añade "— Flujo".
  // default: el título cuando una página no define el suyo (p. ej. la home).
  title: {
    template: "%s — Flujo",
    default: "Flujo — Tu trabajo, en movimiento",
  },
  description: DESCRIPCION,
  openGraph: {
    title: "Flujo — Tu trabajo, en movimiento",
    description: DESCRIPCION,
    siteName: "Flujo",
    locale: "es_ES",
    type: "website",
    // La imagen OG la aporta automáticamente app/opengraph-image.js.
  },
};

// themeColor (color del chrome del navegador móvil) va en el export viewport.
export const viewport = {
  themeColor: "#0f1722",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${inter.variable} h-full`}>
      <body className="flex min-h-screen flex-col antialiased">
        {/* Skip-link: 1er elemento del body. Invisible (sr-only) hasta que se tabula;
            entonces salta el foco directo al contenido, brincándose la barra (a11y, §5.11). */}
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-acento focus:px-4 focus:py-2 focus:font-medium focus:text-fondo"
        >
          Saltar al contenido
        </a>

        <Navbar />

        {/* El nav vive FUERA de <main> para que el skip-link salte por encima de él.
            tabindex="-1" permite enfocar <main> por programa (el skip-link) sin meterlo en el orden de tabulación. */}
        <main id="contenido" tabIndex={-1} className="flex flex-1 flex-col">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
