// Clases compartidas para mantener la UI consistente (DRY).

// Anillo de foco visible para elementos interactivos (a11y). outline-offset
// dibuja el anillo FUERA del botón, sobre el fondo oscuro, así se ve incluso
// en botones de color (teal). Se aplica con focus-visible (solo teclado).
export const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento";
