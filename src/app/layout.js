import { Inter } from "next/font/google";
import "./globals.css";

// Inter como fuente variable: Next la auto-aloja (sin pedirla a Google en runtime)
// y expone todos los pesos. Usamos font-normal(400)/font-medium(500)/font-semibold(600) en el markup.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Flujo — Organiza tu trabajo",
  description:
    "Gestor de tareas Kanban para organizar tu trabajo y mantenerlo en movimiento.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${inter.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
