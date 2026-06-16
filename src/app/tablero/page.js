import { redirect } from "next/navigation";
import { obtenerUsuario } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Columna from "@/components/Columna";

export const metadata = { title: "Tablero — Flujo" };

// Ruta protegida: sin sesión, a /login.
export default async function PaginaTablero() {
  const usuario = await obtenerUsuario();
  if (!usuario) redirect("/login");

  // Columnas del usuario ordenadas por "orden"; dentro, sus tareas también por "orden".
  // include trae las tareas relacionadas en la misma consulta.
  const columnas = await prisma.columna.findMany({
    where: { usuarioId: usuario.id },
    orderBy: { orden: "asc" },
    include: {
      tareas: { orderBy: { orden: "asc" } },
    },
  });

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-8 sm:px-6">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-tinta">Hola, {usuario.nombre}</h1>
        <p className="mt-1 text-sm text-tinta-suave">Este es tu tablero.</p>
      </header>

      {/* Móvil (320px): scroll horizontal, cada columna con ancho fijo.
          sm+: las 3 columnas en una fila (grid de 3). */}
      <div className="flex flex-1 gap-4 overflow-x-auto pb-4 sm:grid sm:grid-cols-3 sm:overflow-visible">
        {columnas.map((columna) => (
          <Columna key={columna.id} columna={columna} />
        ))}
      </div>
    </section>
  );
}
