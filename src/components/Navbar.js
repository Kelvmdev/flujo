// Barra superior global de Flujo.
// Izquierda: logo (cuadrito con la inicial) + nombre + tagline sutil.
// Derecha: hueco reservado para el menú de usuario (se llena en P4 con la autenticación).
export default function Navbar() {
  return (
    <header className="border-b border-linea bg-superficie">
      {/* max-w + mx-auto: el fondo/borde va a todo el ancho, pero el contenido se contiene en pantallas anchas (4K). */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Marca */}
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-acento-suave font-semibold text-acento"
          >
            F
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="font-semibold leading-tight text-tinta">Flujo</span>
            {/* La tagline se oculta en móvil (320px) para no apretar la barra. */}
            <span className="hidden text-xs leading-tight text-tinta-suave sm:block">
              Tu trabajo, en movimiento.
            </span>
          </div>
        </div>

        {/* Menú de usuario — reservado para P4 (autenticación). */}
        <div className="shrink-0" />
      </div>
    </header>
  );
}
