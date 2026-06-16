import { redirect } from "next/navigation";
import RegistroForm from "@/components/RegistroForm";
import { obtenerUsuario } from "@/lib/auth";

export const metadata = { title: "Crear cuenta — Flujo" };

export default async function PaginaRegistro() {
  // Si ya hay sesión, no tiene sentido registrarse: al tablero.
  if (await obtenerUsuario()) redirect("/tablero");

  return (
    <section className="flex flex-1 items-center justify-center px-4 py-12">
      <RegistroForm />
    </section>
  );
}
