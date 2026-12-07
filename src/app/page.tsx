import { FileText } from "lucide-react";
import { redirect } from "next/navigation";
import { Logo } from "@/app/_componentes/Encabezado";
import { BotonEnlace } from "@/app/_componentes/ui";
import { obtenerSesion, rutaInicio } from "@/app/_lib/sesion";

const HABILIDADES_MUESTRA = ["Python", "SQL", "Power BI", "Excel", "Pandas"];

const BARRA_MUESTRA = [
  { texto: "Obligatorias", ancho: 40, color: "#4338ca" },
  { texto: "Deseables", ancho: 17.5, color: "#6366f1" },
  { texto: "Experiencia", ancho: 15, color: "#0e7490" },
  { texto: "Educación", ancho: 10, color: "#0891b2" },
  { texto: "Idiomas", ancho: 10, color: "#64748b" },
];

export default async function Inicio() {
  const sesion = await obtenerSesion();
  if (sesion) redirect(rutaInicio(sesion.rol));

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="flex flex-col justify-center bg-fondo px-6 py-14 sm:px-12 lg:px-14">
        <div className="mx-auto grid w-full max-w-xl gap-7">
          <Logo subtitulo="Lectura automática de CVs · Evaluación transparente" />

          <div className="grid gap-4">
            <h1 className="text-[1.85rem] font-extrabold leading-[1.16] tracking-tight text-texto sm:text-[2.15rem] xl:text-[2.35rem]">
              <span className="sm:whitespace-nowrap">Postula con tu CV en PDF.</span>
              <br />
              Nosotros hacemos el resto.
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-texto-2">
              El sistema extrae tu experiencia, educación, habilidades e idiomas para apoyar al reclutador. Cada perfil se revisa
              con el PDF original: el puntaje es una guía, no una decisión automática.
            </p>
          </div>

          <div className="grid gap-3 sm:flex sm:flex-wrap">
            <BotonEnlace href="/registro" className="px-5 py-3">
              Crear cuenta de postulante
            </BotonEnlace>
            <BotonEnlace href="/ingresar" variante="secundario" className="px-5 py-3">
              Ingresar
            </BotonEnlace>
          </div>

          <p className="max-w-lg border-t border-borde pt-5 text-xs leading-relaxed text-texto-2">
            Tus datos se tratan conforme a la Ley N.° 29733, Ley de Protección de Datos Personales. Puedes eliminar tu postulación o
            tu cuenta completa en cualquier momento.
          </p>
        </div>
      </section>

      <aside
        aria-label="Vista previa de lectura automática de un CV"
        className="flex flex-col justify-center bg-[#0B122E] px-6 py-14 text-white sm:px-12 lg:px-16"
      >
        <div className="mx-auto grid w-full max-w-md gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-200/75">
            Así lee el sistema un CV en PDF
          </p>

          <div className="grid gap-5 rounded-2xl border border-white/12 bg-white/[0.04] p-6 shadow-xl">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-lg bg-primario/25 text-indigo-200">
                  <FileText aria-hidden className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">CV_Postulante.pdf</p>
                  <p className="text-xs text-slate-300/80">Datos estructurados extraídos</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                Lectura lista
              </span>
            </div>

            <dl className="grid grid-cols-3 gap-2.5">
              {[
                ["Experiencia", "4 años"],
                ["Educación", "Universitario"],
                ["Idioma", "Inglés B2"],
              ].map(([etiqueta, valor]) => (
                <div key={etiqueta} className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
                  <dt className="text-[11px] text-slate-300/75">{etiqueta}</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-white">{valor}</dd>
                </div>
              ))}
            </dl>

            <div className="grid gap-2">
              <p className="text-[11px] font-medium uppercase tracking-wider text-indigo-200/70">Habilidades detectadas</p>
              <div className="flex flex-wrap gap-1.5">
                {HABILIDADES_MUESTRA.map((h) => (
                  <span key={h} className="rounded-md border border-indigo-400/25 bg-indigo-500/15 px-2.5 py-1 text-xs font-medium text-indigo-100">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-3 rounded-2xl bg-superficie px-5 py-4 text-texto shadow-lg">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-bold text-texto">Desglose por criterio</p>
              <span className="rounded-lg bg-primario px-2.5 py-1 text-xs font-bold tabular-nums text-white">
                92,50 / 100
              </span>
            </div>
            <div aria-hidden className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              {BARRA_MUESTRA.map((b) => (
                <span key={b.texto} style={{ width: `${b.ancho}%`, backgroundColor: b.color }} className="h-full border-r border-white last:border-r-0" />
              ))}
            </div>
            <p className="text-xs text-texto-2">El reclutador revisa cada criterio junto al PDF original.</p>
          </div>
        </div>
      </aside>
    </main>
  );
}
