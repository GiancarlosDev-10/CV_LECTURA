import { Inbox } from "lucide-react";
import { notFound } from "next/navigation";
import { generarRanking } from "@/aplicacion/generarRanking";
import { RefrescoAutomatico } from "@/app/_componentes/RefrescoAutomatico";
import { AdvertenciaPuntaje, Boton, BotonEnlace, EnlaceVolver, TituloPagina, formatoFecha } from "@/app/_componentes/ui";
import { EstadoVacio } from "@/app/_componentes/visual";
import { requerirRol } from "@/app/_lib/sesion";
import type { CvExtraido } from "@/dominio/entidades/cvExtraido";
import type { EstadoPostulacion as Estado } from "@/dominio/entidades/postulacion";
import type { ResultadoPuntaje } from "@/dominio/puntaje/calcularPuntaje";
import { cambiarEstadoOferta } from "./acciones";
import { TablaRanking } from "./TablaRanking";

export default async function PaginaRanking({ params }: PageProps<"/reclutador/ofertas/[id]">) {
  const { id } = await params;
  const { db, usuarioId } = await requerirRol("reclutador");

  const { data: oferta } = await db
    .from("ofertas")
    .select("id, titulo, estado, creado_en")
    .eq("id", id)
    .eq("reclutador_id", usuarioId)
    .maybeSingle();
  if (!oferta) notFound();

  const { data } = await db
    .from("postulaciones")
    .select("id, estado, puntaje, desglose, subido_en, cv_extraido, motivo_revision, decision")
    .eq("oferta_id", id);

  const filas = (data ?? []).map((p) => ({
    id: p.id as string,
    estado: p.estado as Estado,
    puntaje: p.puntaje === null ? null : Number(p.puntaje),
    subidoEn: p.subido_en as string,
    cv: p.cv_extraido as CvExtraido | null,
    desglose: p.desglose as ResultadoPuntaje["desglose"] | null,
    motivo: p.motivo_revision as string | null,
    decision: p.decision as "preseleccionado" | "descartado" | null,
  }));
  const { clasificadas, enCurso, revisionManual } = generarRanking(filas);
  const preseleccionados = filas.filter((f) => f.decision === "preseleccionado").length;

  return (
    <>
      <RefrescoAutomatico activo={enCurso.length > 0} />
      <EnlaceVolver href="/reclutador" texto="Volver a mis ofertas" />
      <TituloPagina
        titulo={oferta.titulo}
        subtitulo={`${oferta.estado === "abierta" ? "Abierta" : "Cerrada"} · publicada el ${formatoFecha(oferta.creado_en)}`}
        acciones={
          <div className="flex flex-wrap gap-2">
            {/* Con postulaciones la oferta queda fija: sus puntajes dependen de estos requisitos */}
            {filas.length === 0 && (
              <BotonEnlace href={`/reclutador/ofertas/${oferta.id}/editar`} variante="secundario">
                Editar oferta
              </BotonEnlace>
            )}
            <form action={cambiarEstadoOferta.bind(null, oferta.id, oferta.estado === "abierta" ? "cerrada" : "abierta")}>
              <Boton variante="secundario">{oferta.estado === "abierta" ? "Cerrar oferta" : "Reabrir oferta"}</Boton>
            </form>
          </div>
        }
      />

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Postulaciones", filas.length],
          ["En el ranking", clasificadas.length],
          ["Revisión manual", revisionManual.length],
          ["Preseleccionados", preseleccionados],
        ].map(([texto, valor]) => (
          <div key={texto} className="rounded-xl border border-borde bg-superficie px-4 py-3">
            <dt className="text-xs font-medium text-texto-2">{texto}</dt>
            <dd className="text-2xl font-bold tabular-nums">{valor}</dd>
          </div>
        ))}
      </dl>

      <AdvertenciaPuntaje />

      {filas.length === 0 ? (
        <EstadoVacio Icono={Inbox} titulo="Aún no hay postulaciones">
          Cuando un postulante envíe su CV, aparecerá aquí con su puntaje y el desglose por criterio.
        </EstadoVacio>
      ) : (
        <TablaRanking clasificadas={clasificadas} revisionManual={revisionManual} enCurso={enCurso} tituloOferta={oferta.titulo} />
      )}
      <p className="text-xs text-texto-2">
        Tono del puntaje: alto ≥ 80 · medio 50–79 · bajo &lt; 50. Los CVs en revisión manual no tienen puntaje y no forman parte del ranking.
      </p>
    </>
  );
}
