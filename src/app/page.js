export default function Home() {
  // flex-1 ocupa el alto restante bajo la barra; centramos el placeholder dentro.
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="text-3xl font-semibold text-tinta sm:text-4xl">Flujo</h1>
      <p className="max-w-md text-base text-tinta-suave sm:text-lg">
        Tu trabajo, en movimiento. Un tablero Kanban simple para organizar tus
        tareas.
      </p>
    </section>
  );
}
