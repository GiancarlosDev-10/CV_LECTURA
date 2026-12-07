import { notFound } from "next/navigation";
import { BotonEnlace, EnlaceVolver, Tarjeta, TituloPagina } from "@/app/_componentes/ui";
import { requerirRol } from "@/app/_lib/sesion";
import { NIVEL_EDUCATIVO, textoAnios } from "@/app/_lib/textos";
import { CONSENTIMIENTO_VIGENTE } from "@/dominio/entidades/consentimiento";
import { RequisitosOfertaSchema } from "@/dominio/entidades/oferta";
import { FormularioPostulacion } from "./FormularioPostulacion";

// El procesamiento del CV (IA) corre con after() dentro de esta ruta.
export const maxDuration = 60;

export default async function PaginaOferta({ params }: PageProps<"/ofertas/[id]">) {
  const { id } = await params;
  const { db, usuarioId } = await requerirRol("postulante");

  const [{ data: oferta }, { data: postulacion }] = await Promise.all([
    db.from("ofertas").select("id, titulo, descripcion, requisitos, estado").eq("id", id).maybeSingle(),
    db.from("postulaciones").select("id").eq("oferta_id", id).eq("postulante_id", usuarioId).maybeSingle(),
  ]);
  if (!oferta) notFound();
  const r = RequisitosOfertaSchema.parse(oferta.requisitos);

  return (
    <>
      <EnlaceVolver href="/ofertas" texto="Volver a ofertas" />
      <TituloPagina titulo={oferta.titulo} />
      <Tarjeta className="grid gap-4 text-sm">
        {oferta.descripcion && <p className="whitespace-pre-line leading-relaxed text-texto-2">{oferta.descripcion}</p>}
        <div className="grid gap-3 border-t border-borde pt-4">
          <h2 className="text-base font-semibold">Requisitos</h2>
          <dl className="grid gap-x-4 gap-y-3 sm:grid-cols-[200px_1fr]">
            <dt className="font-medium text-texto-2">Habilidades obligatorias</dt>
            <dd className="flex flex-wrap gap-1.5">
              {r.habilidadesObligatorias.length > 0
                ? r.habilidadesObligatorias.map((h) => (
                    <span key={h} className="rounded-md bg-primario-suave px-2 py-0.5 text-xs font-medium text-primario-oscuro">
                      {h}
                    </span>
                  ))
                : "—"}
            </dd>
            <dt className="font-medium text-texto-2">Habilidades deseables</dt>
            <dd className="flex flex-wrap gap-1.5">
              {r.habilidadesDeseables.length > 0
                ? r.habilidadesDeseables.map((h) => (
                    <span key={h} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-texto-2">
                      {h}
                    </span>
                  ))
                : "—"}
            </dd>
            <dt className="font-medium text-texto-2">Experiencia</dt>
            <dd>{r.aniosExperiencia === 0 ? "Sin experiencia previa" : textoAnios(r.aniosExperiencia)}</dd>
            <dt className="font-medium text-texto-2">Nivel educativo</dt>
            <dd>{r.nivelEducativo ? NIVEL_EDUCATIVO[r.nivelEducativo] : "No se exige"}</dd>
            <dt className="font-medium text-texto-2">Idiomas</dt>
            <dd>{r.idiomas.map((i) => `${i.idioma} ${i.nivel}`).join(", ") || "No se exigen"}</dd>
          </dl>
        </div>
      </Tarjeta>

      {postulacion ? (
        <Tarjeta className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm">
            <span className="font-semibold text-exito">✓ Ya postulaste a esta oferta.</span> Puedes ver el estado o eliminar tus datos.
          </p>
          <BotonEnlace href="/mis-postulaciones" variante="secundario">
            Mis postulaciones
          </BotonEnlace>
        </Tarjeta>
      ) : oferta.estado !== "abierta" ? (
        <Tarjeta>Esta oferta ya no recibe postulaciones.</Tarjeta>
      ) : (
        <Tarjeta>
          <h2 className="mb-4 text-base font-semibold">Postular con tu CV</h2>
          <FormularioPostulacion
            ofertaId={oferta.id}
            postulanteId={usuarioId}
            consentimiento={{ version: CONSENTIMIENTO_VIGENTE.version, puntos: [...CONSENTIMIENTO_VIGENTE.puntos] }}
          />
        </Tarjeta>
      )}
    </>
  );
}
