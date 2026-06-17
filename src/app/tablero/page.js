import { redirect } from "next/navigation";
import { obtenerUsuario } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import TableroDnd from "@/components/TableroDnd";

// title usa el template del layout ("Tablero — Flujo").
// robots.index:false → /tablero es privado, que no lo indexen los buscadores.
export const metadata = {
  title: "Tablero",
  robots: { index: false },
};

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

      {/* La cuadrícula y el drag & drop viven en el envoltorio cliente.
          page.js sigue siendo Server Component: solo lee la BD y entrega datos. */}
      <TableroDnd columnas={columnas} />
    </section>
  );
}
