import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/app/_componentes/Encabezado";
import { EnlaceVolver, Tarjeta } from "@/app/_componentes/ui";
import { obtenerSesion, rutaInicio } from "@/app/_lib/sesion";
import { FormularioRegistro } from "./FormularioRegistro";

export const metadata = { title: "Crear cuenta · CV Lectura" };

export default async function PaginaRegistro() {
  const sesion = await obtenerSesion();
  if (sesion) redirect(rutaInicio(sesion.rol));

  return (
    <main className="mx-auto grid w-full max-w-md flex-1 content-center gap-5 px-6 py-12">
      <EnlaceVolver href="/" texto="Volver al inicio" />
      <Tarjeta className="grid gap-6 shadow-xs">
        <div className="grid gap-3">
          <Link href="/" aria-label="CV Lectura — inicio" className="w-fit">
            <Logo />
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Crear cuenta de postulante</h1>
            <p className="mt-1 text-sm text-texto-2">Con tu cuenta podrás postular a ofertas y eliminar tus datos cuando quieras.</p>
          </div>
        </div>
        <FormularioRegistro />
      </Tarjeta>
      <p className="text-center text-sm text-texto-2">
        ¿Ya tienes cuenta?{" "}
        <Link href="/ingresar" className="font-semibold text-primario hover:underline">
          Ingresa
        </Link>
      </p>
    </main>
  );
}
