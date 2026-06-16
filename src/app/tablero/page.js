import { redirect } from "next/navigation";
import { obtenerUsuario } from "@/lib/auth";

export const metadata = { title: "Tablero — Flujo" };

// Ruta protegida: sin sesión, a /login. (Placeholder por ahora — el tablero
// real y el CRUD llegan en la próxima tanda.)
export default async function PaginaTablero() {
  const usuario = await obtenerUsuario();
  if (!usuario) redirect("/login");

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold text-tinta">
        Hola, {usuario.nombre}
      </h1>
      <p className="mt-2 text-tinta-suave">
        Tu tablero aparecerá aquí muy pronto.
      </p>
    </section>
  );
}
