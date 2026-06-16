import TarjetaTarea from "@/components/TarjetaTarea";
import FormularioNuevaTarea from "@/components/FormularioNuevaTarea";

// Una columna del tablero: título, contador, lista de tarjetas y, al pie,
// el formulario para crear una tarea nueva.
export default function Columna({ columna }) {
  const tareas = columna.tareas;

  return (
    <section className="flex w-72 shrink-0 flex-col rounded-xl border border-linea bg-superficie sm:w-auto">
      <header className="flex items-center justify-between gap-2 border-b border-linea px-4 py-3">
        <h2 className="font-medium text-tinta">{columna.titulo}</h2>
        <span className="rounded-full bg-superficie-2 px-2 py-0.5 text-xs text-tinta-suave">
          {tareas.length}
        </span>
      </header>

      <div className="flex flex-1 flex-col gap-2 p-3">
        {tareas.length === 0 ? (
          <p className="px-1 py-6 text-center text-sm text-tinta-suave">
            Sin tareas todavía
          </p>
        ) : (
          tareas.map((tarea) => <TarjetaTarea key={tarea.id} tarea={tarea} />)
        )}
      </div>

      <div className="border-t border-linea p-3">
        <FormularioNuevaTarea columnaId={columna.id} />
      </div>
    </section>
  );
}
