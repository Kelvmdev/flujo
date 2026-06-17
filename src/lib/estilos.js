// Clases compartidas para mantener la UI consistente (DRY).

// Anillo de foco visible para elementos interactivos (a11y). outline-offset
// dibuja el anillo FUERA del botón, sobre el fondo oscuro, así se ve incluso
// en botones de color (teal). Se aplica con focus-visible (solo teclado).
export const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento";

// Feedback de "hundido" al pulsar un botón: encoge al 95% mientras se mantiene.
// "transition" anima el cambio (en Tailwind v4 incluye la propiedad `scale`).
// NO usamos motion-safe: (encierra la regla en @media no-preference y se rompe
// si el SO tiene animaciones apagadas). El respeto a "reducir movimiento" lo da
// el bloque @media (prefers-reduced-motion: reduce) de globals.css (duración ~0).
// disabled:active:scale-100: un botón deshabilitado no se hunde.
export const PRESION =
  "transition active:scale-95 disabled:active:scale-100";
