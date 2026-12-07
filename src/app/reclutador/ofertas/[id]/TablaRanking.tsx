"use client";

import { Eye, Search, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Boton, BotonEnlace, EstadoPostulacion, Puntaje, Tarjeta, formatoFecha } from "@/app/_componentes/ui";
import { BarraDesglose, ChipsHabilidades, InsigniaDecision, LeyendaDesglose } from "@/app/_componentes/visual";
import { MOTIVOS_REVISION, NIVEL_EDUCATIVO, textoAnios } from "@/app/_lib/textos";
import type { CvExtraido } from "@/dominio/entidades/cvExtraido";
import type { EstadoPostulacion as Estado } from "@/dominio/entidades/postulacion";
import type { ResultadoPuntaje } from "@/dominio/puntaje/calcularPuntaje";

export interface FilaRanking {
  id: string;
  estado: Estado;
  puntaje: number | null;
  subidoEn: string;
  cv: CvExtraido | null;
  desglose: ResultadoPuntaje["desglose"] | null;
  motivo: string | null;
  decision: "preseleccionado" | "descartado" | null;
}

export interface FilaClasificada extends FilaRanking {
  posicion: number;
}

type Filtro = "todas" | "sin_decidir" | "preseleccionado" | "descartado" | "revision";

export function TablaRanking({
  clasificadas,
  revisionManual,
  enCurso,
  tituloOferta,
}: {
  clasificadas: FilaClasificada[];
  revisionManual: FilaRanking[];
  enCurso: FilaRanking[];
  tituloOferta: string;
}) {
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [busqueda, setBusqueda] = useState("");

  const todas = useMemo(() => [...clasificadas, ...revisionManual, ...enCurso], [clasificadas, revisionManual, enCurso]);

  const nombresRepetidos = useMemo(() => {
    const conteo = new Map<string, number>();
    for (const f of todas) {
      const clave = f.cv?.nombre?.trim().toLowerCase();
      if (clave) conteo.set(clave, (conteo.get(clave) ?? 0) + 1);
    }
    return new Set([...conteo.entries()].filter(([, n]) => n > 1).map(([k]) => k));
  }, [todas]);

  const conteos = useMemo(
    () => ({
      todas: todas.length,
      sin_decidir: todas.filter((f) => f.decision === null).length,
      preseleccionado: todas.filter((f) => f.decision === "preseleccionado").length,
      descartado: todas.filter((f) => f.decision === "descartado").length,
      revision: revisionManual.length + enCurso.length,
    }),
    [todas, revisionManual.length, enCurso.length],
  );

  const termino = busqueda.trim().toLowerCase();

  const coincide = (f: FilaRanking) => {
    if (filtro === "sin_decidir" && f.decision !== null) return false;
    if (filtro === "preseleccionado" && f.decision !== "preseleccionado") return false;
    if (filtro === "descartado" && f.decision !== "descartado") return false;
    if (filtro === "revision" && f.estado === "procesada") return false;
    if (!termino) return true;
    const texto = [f.cv?.nombre, f.cv?.email, ...(f.cv?.habilidades ?? []), f.id.slice(0, 8)].filter(Boolean).join(" ").toLowerCase();
    return texto.includes(termino);
  };

  const clasificadasVisibles = clasificadas.filter(coincide);
  const fueraDeRankingVisibles = [...revisionManual, ...enCurso].filter(coincide);
  const hayResultados = clasificadasVisibles.length > 0 || fueraDeRankingVisibles.length > 0;

  const opcionesFiltro: { valor: Filtro; etiqueta: string; cantidad: number }[] = [
    { valor: "todas", etiqueta: "Todas", cantidad: conteos.todas },
    { valor: "sin_decidir", etiqueta: "Sin decidir", cantidad: conteos.sin_decidir },
    { valor: "preseleccionado", etiqueta: "Preseleccionados", cantidad: conteos.preseleccionado },
    { valor: "descartado", etiqueta: "Descartados", cantidad: conteos.descartado },
    { valor: "revision", etiqueta: "Revisión manual", cantidad: conteos.revision },
  ];

  return (
    <Tarjeta relleno="ninguno" className="overflow-x-auto">
      <div className="grid gap-3 border-b border-borde px-4 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold">Ranking de postulantes</h2>
          <LeyendaDesglose />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar postulaciones">
            {opcionesFiltro.map((op) => {
              const activo = filtro === op.valor;
              return (
                <button
                  key={op.valor}
                  type="button"
                  onClick={() => setFiltro(op.valor)}
                  aria-pressed={activo}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    activo
                      ? "border-primario bg-primario text-white"
                      : "border-borde bg-superficie text-texto-2 hover:border-slate-300 hover:bg-slate-50 hover:text-texto"
                  }`}
                >
                  {op.etiqueta}
                  <span
                    className={`rounded-full px-1.5 py-0.2 tabular-nums text-[11px] ${
                      activo ? "bg-white/20 text-white" : "bg-slate-100 text-texto-2"
                    }`}
                  >
                    {op.cantidad}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search aria-hidden className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar nombre, correo o habilidad…"
              aria-label="Buscar postulantes"
              className="w-full rounded-lg border border-slate-300 bg-superficie py-1.5 pl-8 pr-7 text-xs transition-colors hover:border-slate-400"
            />
            {busqueda && (
              <button
                type="button"
                onClick={() => setBusqueda("")}
                aria-label="Limpiar búsqueda"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-texto"
              >
                <X aria-hidden className="size-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {!hayResultados ? (
        <div className="grid justify-items-center gap-2 px-6 py-10 text-center text-sm text-texto-2">
          <p>No hay postulaciones que coincidan con el filtro actual.</p>
          <Boton
            type="button"
            variante="secundario"
            tamano="sm"
            onClick={() => {
              setFiltro("todas");
              setBusqueda("");
            }}
          >
            Limpiar filtros
          </Boton>
        </div>
      ) : (
        <table className="w-full min-w-[820px] text-sm">
          <caption className="sr-only">Ranking de postulantes de la oferta {tituloOferta}</caption>
          <thead className="bg-slate-50/80">
            <tr className="border-b border-borde text-left text-xs uppercase tracking-wide text-texto-2">
              <th scope="col" className="px-4 py-3 font-semibold">
                #
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Postulante y habilidades obligatorias
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Puntaje y desglose
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Decisión
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Estado
              </th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">
                <span className="sr-only">Acción</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borde">
            {clasificadasVisibles.map((f) => {
              const nombre = f.cv?.nombre ?? "CV sin nombre extraído";
              const repetido = f.cv?.nombre ? nombresRepetidos.has(f.cv.nombre.trim().toLowerCase()) : false;
              return (
                <tr key={f.id} className="align-top transition-colors hover:bg-slate-50/80">
                  <td className="px-4 py-3.5 text-base font-bold tabular-nums text-texto-2">{f.posicion}</td>
                  <td className="grid gap-1.5 px-4 py-3.5">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <Link
                        href={`/reclutador/postulaciones/${f.id}`}
                        className="font-semibold text-texto underline-offset-2 hover:text-primario hover:underline"
                      >
                        {nombre}
                      </Link>
                      {repetido && (
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-texto-2">#{f.id.slice(0, 6)}</span>
                      )}
                    </div>
                    <span className="text-xs text-texto-2">
                      {textoAnios(f.cv?.aniosExperiencia)} · {f.cv?.nivelEducativo ? NIVEL_EDUCATIVO[f.cv.nivelEducativo] : "educación no indicada"}
                      {f.cv?.email && ` · ${f.cv.email}`}
                    </span>
                    <span className="text-[11px] text-texto-2/85">Recibida el {formatoFecha(f.subidoEn)}</span>
                    {f.desglose && <ChipsHabilidades cumplidas={f.desglose.obligatorias.cumplidas} faltantes={f.desglose.obligatorias.faltantes} />}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="grid justify-items-start gap-2">
                      <Puntaje valor={f.puntaje!} />
                      {f.desglose && <BarraDesglose desglose={f.desglose} compacta />}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <InsigniaDecision decision={f.decision} />
                  </td>
                  <td className="px-4 py-3.5">
                    <EstadoPostulacion estado={f.estado} />
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <BotonEnlace href={`/reclutador/postulaciones/${f.id}`} variante="secundario" tamano="sm">
                      <Eye aria-hidden className="size-3.5" /> Ver detalle
                    </BotonEnlace>
                  </td>
                </tr>
              );
            })}

            {fueraDeRankingVisibles.length > 0 && (
              <tr className="bg-aviso/5">
                <td colSpan={6} className="px-4 py-2 text-xs font-semibold text-aviso">
                  Fuera del ranking — Revisión manual y en proceso ({fueraDeRankingVisibles.length})
                </td>
              </tr>
            )}

            {fueraDeRankingVisibles.map((f) => (
              <tr key={f.id} className="align-top transition-colors hover:bg-slate-50/80">
                <td className="px-4 py-3.5 text-texto-2">—</td>
                <td className="grid gap-1 px-4 py-3.5">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <Link
                      href={`/reclutador/postulaciones/${f.id}`}
                      className="font-semibold text-texto underline-offset-2 hover:text-primario hover:underline"
                    >
                      {f.cv?.nombre ?? "CV sin nombre extraído"}
                    </Link>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-texto-2">#{f.id.slice(0, 8)}</span>
                  </div>
                  <span className="text-xs text-texto-2">
                    {f.estado === "pendiente_revision_manual"
                      ? `${MOTIVOS_REVISION[f.motivo ?? ""] ?? "Requiere revisión"} · Recibida el ${formatoFecha(f.subidoEn)}`
                      : `Recibida el ${formatoFecha(f.subidoEn)}`}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-sm italic text-texto-2">
                  {f.estado === "pendiente_revision_manual" ? "Sin puntaje" : "Calculando…"}
                </td>
                <td className="px-4 py-3.5">
                  <InsigniaDecision decision={f.decision} />
                </td>
                <td className="px-4 py-3.5">
                  <EstadoPostulacion estado={f.estado} />
                </td>
                <td className="px-4 py-3.5 text-right">
                  <BotonEnlace href={`/reclutador/postulaciones/${f.id}`} variante="secundario" tamano="sm">
                    <Eye aria-hidden className="size-3.5" /> Revisar CV
                  </BotonEnlace>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Tarjeta>
  );
}
