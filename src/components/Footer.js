import { FOCO } from "@/lib/estilos";

// Footer global de Flujo (Server Component): marca + tagline, año dinámico y
// enlace al repo. Aparece al fondo de todas las páginas.
export default function Footer() {
  const año = new Date().getFullYear();

  return (
    <footer className="border-t border-linea bg-superficie">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm sm:flex-row sm:px-6">
        {/* Marca + tagline (se envuelven sin romper a 320px). */}
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center">
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-acento-suave text-xs font-semibold text-acento"
          >
            F
          </span>
          <span className="font-medium text-tinta">Flujo</span>
          <span className="text-tinta-suave">Tu trabajo, en movimiento.</span>
        </div>

        {/* Enlaces + copyright. */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-tinta-suave">
          <a
            href="https://github.com/Kelvmdev/flujo"
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded transition hover:text-tinta ${FOCO}`}
          >
            GitHub
          </a>
          <span>© {año} Flujo</span>
        </div>
      </div>
    </footer>
  );
}
