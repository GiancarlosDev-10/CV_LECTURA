import { BriefcaseBusiness, ChevronRight, PlusCircle, Users } from "lucide-react";
import Link from "next/link";
import { BotonEnlace, TituloPagina, formatoFecha } from "@/app/_componentes/ui";
import { EstadoVacio } from "@/app/_componentes/visual";
import { requerirRol } from "@/app/_lib/sesion";

export const metadata = { title: "Mis ofertas · CV Lectura" };

export default async function PaginaMisOfertas() {
  const { db, usuarioId } = await requerirRol("reclutador");
  const { data: ofertas } = await db
    .from("ofertas")
    .select("id, titulo, estado, creado_en, postulaciones(estado)")
    .eq("reclutador_id", usuarioId)
    .order("creado_en", { ascending: false });
  const lista = ofertas ?? [];

  const abiertas = lista.filter((o) => o.estado === "abierta").length;
  const totalPostulaciones = lista.reduce((acc, o) => acc + ((o.postulaciones ?? []) as { estado: string }[]).length, 0);
  const totalRevision = lista.reduce(
    (acc, o) => acc + ((o.postulaciones ?? []) as { estado: string }[]).filter((p) => p.estado === "pendiente_revision_manual").length,
    0,
  );

  return (
    <>
      <TituloPagina
        titulo="Mis ofertas"
        subtitulo="Abre una oferta para ver el ranking de postulantes."
        acciones={
          <BotonEnlace href="/reclutador/ofertas/nueva">
            <PlusCircle aria-hidden className="size-4" /> Nueva oferta
          </BotonEnlace>
        }
      />

      {lista.length > 0 && (
        <dl className="grid grid-cols-3 gap-3">
          {[
            ["Ofertas abiertas", abiertas],
            ["Postulaciones totales", totalPostulaciones],
            ["Pendientes de revisión manual", totalRevision],
          ].map(([texto, valor]) => (
            <div key={texto} className="rounded-xl border border-borde bg-superficie px-4 py-3">
              <dt className="text-xs font-medium text-texto-2">{texto}</dt>
              <dd className="text-2xl font-bold tabular-nums">{valor}</dd>
            </div>
          ))}
        </dl>
      )}

      {lista.length === 0 ? (
        <EstadoVacio Icono={BriefcaseBusiness} titulo="Aún no publicaste ofertas">
          Crea tu primera oferta con sus requisitos y pesos; los postulantes podrán enviar su CV.
        </EstadoVacio>
      ) : (
        <div className="grid gap-3">
          {lista.map((o) => {
            const postulaciones = (o.postulaciones ?? []) as { estado: string }[];
            const revision = postulaciones.filter((p) => p.estado === "pendiente_revision_manual").length;
            const cerrada = o.estado !== "abierta";
            return (
              <Link
                key={o.id}
                href={`/reclutador/ofertas/${o.id}`}
                className={`group flex flex-wrap items-center justify-between gap-4 rounded-xl border border-borde px-5 py-4 transition-all hover:border-primario/50 hover:shadow-sm ${
                  cerrada ? "bg-slate-50/70" : "bg-superficie"
                }`}
              >
                <div className="grid gap-1">
                  <span className="font-semibold group-hover:text-primario">{o.titulo}</span>
                  <span className="text-xs text-texto-2">Publicada el {formatoFecha(o.creado_en)}</span>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <span className="inline-flex items-center gap-1.5 tabular-nums text-texto-2">
                    <Users aria-hidden className="size-4" /> {postulaciones.length}{" "}
                    {postulaciones.length === 1 ? "postulación" : "postulaciones"}
                  </span>
                  {revision > 0 && (
                    <span className="rounded-full bg-aviso/10 px-2.5 py-0.5 text-xs font-semibold text-aviso">
                      {revision} en revisión manual
                    </span>
                  )}
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${cerrada ? "bg-slate-200/70 text-texto-2" : "bg-exito/10 text-exito"}`}>
                    {cerrada ? "Cerrada" : "Abierta"}
                  </span>
                  <ChevronRight aria-hidden className="size-5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-primario" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
