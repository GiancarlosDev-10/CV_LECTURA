import { Briefcase, FileStack, LogOut, PlusCircle, Search } from "lucide-react";
import Link from "next/link";
import { salir } from "@/app/_acciones/autenticacion";
import type { Sesion } from "@/app/_lib/sesion";
import { EnlaceNav } from "./EnlaceNav";

const ENLACES = {
  reclutador: [
    { href: "/reclutador", texto: "Mis ofertas", Icono: Briefcase, exacto: false, excluirPrefijo: "/reclutador/ofertas/nueva" },
    { href: "/reclutador/ofertas/nueva", texto: "Nueva oferta", Icono: PlusCircle, exacto: true, excluirPrefijo: undefined },
  ],
  postulante: [
    { href: "/ofertas", texto: "Ofertas", Icono: Search, exacto: false, excluirPrefijo: undefined },
    { href: "/mis-postulaciones", texto: "Mis postulaciones", Icono: FileStack, exacto: false, excluirPrefijo: undefined },
  ],
} as const;

export function Logo({ subtitulo }: { subtitulo?: string } = {}) {
  return (
    <span className="inline-flex items-center gap-3 tracking-tight">
      <span
        aria-hidden
        className={`grid shrink-0 place-items-center rounded-lg bg-primario font-bold text-white shadow-xs ${
          subtitulo ? "size-10 text-base" : "size-8 text-sm"
        }`}
      >
        CV
      </span>
      <span className="grid leading-tight">
        <span className="text-lg font-bold text-texto">
          <span className="sr-only">CV </span>Lectura
        </span>
        {subtitulo && <span className="text-xs font-medium text-texto-2">{subtitulo}</span>}
      </span>
    </span>
  );
}

export function Encabezado({ sesion }: { sesion: Sesion }) {
  const etiqueta = sesion.nombre || sesion.email;
  const inicial = etiqueta.trim().charAt(0).toUpperCase() || "U";

  return (
    <header className="sticky top-0 z-10 border-b border-borde bg-superficie/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <Link href="/" aria-label="CV Lectura — inicio">
          <Logo />
        </Link>
        <nav aria-label="Principal" className="flex flex-wrap items-center gap-1">
          {ENLACES[sesion.rol].map(({ href, texto, Icono, exacto, excluirPrefijo }) => (
            <EnlaceNav key={href} href={href} exacto={exacto} excluirPrefijo={excluirPrefijo}>
              <Icono aria-hidden className="size-4" />
              {texto}
            </EnlaceNav>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 text-xs text-texto-2 md:inline-flex" title={sesion.email}>
            <span aria-hidden className="grid size-7 place-items-center rounded-full bg-primario-suave text-xs font-bold text-primario-oscuro">
              {inicial}
            </span>
            <span className="max-w-44 truncate font-medium text-texto">{etiqueta}</span>
            <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-medium capitalize">{sesion.rol}</span>
          </span>
          <span aria-hidden className="hidden h-4 w-px bg-borde md:inline-block" />
          <form action={salir}>
            <button type="submit" className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm text-texto-2 transition-colors hover:bg-error/5 hover:text-error">
              <LogOut aria-hidden className="size-4" />
              Salir
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}

export function Contenedor({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 sm:px-6">{children}</main>;
}
