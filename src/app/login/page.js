import { redirect } from "next/navigation";
import LoginForm from "@/components/LoginForm";
import { obtenerUsuario } from "@/lib/auth";

export const metadata = { title: "Iniciar sesión — Flujo" };

export default async function PaginaLogin() {
  if (await obtenerUsuario()) redirect("/tablero");

  return (
    <section className="flex flex-1 items-center justify-center px-4 py-12">
      <LoginForm />
    </section>
  );
}
