@AGENTS.md

## 🔒 Regla de secretos (SIEMPRE)
Nunca muestres en el chat el VALOR de un secreto: contraseñas, `DATABASE_URL`,
`DIRECT_URL`, tokens, claves de sesión, ni el contenido de `.env`/`.env.local`.
Si necesitas referirte a uno, enmascáralo (ej. `postgresql://...@...neon.tech/...`)
o nómbralo por su clave (`DATABASE_URL`). El usuario copia tus respuestas y las pega
en otros chats, así que un valor visible = secreto filtrado. Para diagnosticar el
`.env`, describe qué clave falta o está mal SIN imprimir su valor.

## 🎓 Regla de enseñanza (SIEMPRE)
Kervin es aprendiz y quiere ENTENDER, no copiar a ciegas. Por cada cosa nueva:
- Explica el PORQUÉ en pocas palabras ANTES del cómo (qué es y para qué sirve).
- Usa una analogía breve cuando aclare algo.
- Pocas palabras, directo, sin relleno ni testamentos.
- NUNCA hagas algo sin que Kervin pueda entender cómo se hizo. Si un cambio es grande
  o no obvio, dilo en 1-2 frases antes de aplicarlo.
- Trabaja en tandas pequeñas, una cosa a la vez.
