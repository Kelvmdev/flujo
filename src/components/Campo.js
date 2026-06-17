// Campo de formulario reutilizable: etiqueta + input + mensaje de error,
// con el estado de error accesible (aria-invalid + aria-describedby).
export default function Campo({ etiqueta, error, id, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-tinta">
        {etiqueta}
      </label>
      <input
        id={id}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="rounded-lg border border-linea bg-superficie-2 px-3 py-2 text-tinta outline-none transition placeholder:text-tinta-suave focus:border-acento focus:ring-2 focus:ring-acento/40 aria-[invalid=true]:border-peligro"
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="text-sm text-peligro-claro">
          {error}
        </p>
      )}
    </div>
  );
}
