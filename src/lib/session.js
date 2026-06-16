import { cookies } from "next/headers";
import crypto from "node:crypto";

// Cookie de sesión firmada (HMAC-SHA256). El navegador guarda un token
// "<datos>.<firma>"; sin el SESSION_SECRET nadie puede falsificar la firma,
// así que el usuario no puede cambiar el uid y hacerse pasar por otro.

const NOMBRE_COOKIE = "sesion";
const DURACION_MS = 7 * 24 * 60 * 60 * 1000; // 7 días

function secreto() {
  const s = process.env.SESSION_SECRET;
  if (!s) throw new Error("Falta SESSION_SECRET en .env.local");
  return s;
}

function firmar(datos) {
  return crypto.createHmac("sha256", secreto()).update(datos).digest("base64url");
}

function crearToken(uid) {
  const datos = Buffer.from(
    JSON.stringify({ uid, exp: Date.now() + DURACION_MS })
  ).toString("base64url");
  return `${datos}.${firmar(datos)}`;
}

function verificarToken(token) {
  if (!token || !token.includes(".")) return null;
  const [datos, firma] = token.split(".");

  // Comparación en tiempo constante para no filtrar la firma por timing.
  const recibida = Buffer.from(firma);
  const esperada = Buffer.from(firmar(datos));
  if (
    recibida.length !== esperada.length ||
    !crypto.timingSafeEqual(recibida, esperada)
  ) {
    return null;
  }

  try {
    const { uid, exp } = JSON.parse(Buffer.from(datos, "base64url").toString());
    if (!uid || !exp || Date.now() > exp) return null;
    return uid;
  } catch {
    return null;
  }
}

export async function crearSesion(uid) {
  const cookieStore = await cookies();
  cookieStore.set(NOMBRE_COOKIE, crearToken(uid), {
    httpOnly: true, // el JS del navegador no puede leerla (protege de XSS)
    secure: process.env.NODE_ENV === "production", // solo HTTPS en producción
    sameSite: "lax", // mitiga CSRF
    path: "/",
    maxAge: DURACION_MS / 1000,
  });
}

export async function cerrarSesionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(NOMBRE_COOKIE);
}

export async function obtenerUidSesion() {
  const cookieStore = await cookies();
  const token = cookieStore.get(NOMBRE_COOKIE)?.value;
  if (!token) return null; // sin cookie no tocamos el secreto
  return verificarToken(token);
}
