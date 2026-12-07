"use client";

import { Check, CircleSlash, RotateCcw, Save, Star } from "lucide-react";
import { useState, useTransition } from "react";
import { Boton, MensajeError } from "@/app/_componentes/ui";
import { registrarDecision } from "./acciones";

type Decision = "preseleccionado" | "descartado" | null;

export function FormularioDecision({
  postulacionId,
  decisionActual,
  notaActual,
}: {
  postulacionId: string;
  decisionActual: Decision;
  notaActual: string;
}) {
  const [nota, setNota] = useState(notaActual);
  const [error, setError] = useState<string>();
  const [guardado, setGuardado] = useState(false);
  const [pendiente, iniciar] = useTransition();

  const notaCambio = nota.trim() !== notaActual.trim();

  const decidir = (decision: Decision) =>
    iniciar(async () => {
      setError(undefined);
      setGuardado(false);
      const r = await registrarDecision({ postulacionId, decision, nota });
      if (!r.ok) setError(r.mensaje);
      else setGuardado(true);
    });

  return (
    <div className="grid gap-3">
      <div className="grid gap-1.5">
        <label htmlFor="nota" className="text-sm font-semibold">
          Nota del reclutador (opcional)
        </label>
        <textarea
          id="nota"
          rows={2}
          maxLength={1000}
          value={nota}
          onChange={(e) => {
            setNota(e.target.value);
            setGuardado(false);
          }}
          placeholder="Ej.: verificar experiencia en SQL en la entrevista"
          className="rounded-lg border border-slate-300 bg-superficie px-3 py-2 text-sm transition-colors hover:border-slate-400"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <Boton
          type="button"
          disabled={pendiente}
          onClick={() => decidir("preseleccionado")}
          variante={decisionActual === "preseleccionado" ? "primario" : "secundario"}
        >
          <Star aria-hidden className="size-4" /> Preseleccionar
        </Boton>
        <Boton
          type="button"
          disabled={pendiente}
          onClick={() => decidir("descartado")}
          variante={decisionActual === "descartado" ? "neutro" : "secundario"}
        >
          <CircleSlash aria-hidden className="size-4" /> Descartar
        </Boton>
        {decisionActual && notaCambio && (
          <Boton type="button" disabled={pendiente} onClick={() => decidir(decisionActual)} variante="secundario">
            <Save aria-hidden className="size-4" /> Guardar nota
          </Boton>
        )}
        {decisionActual && (
          <Boton type="button" disabled={pendiente} onClick={() => decidir(null)} variante="fantasma">
            <RotateCcw aria-hidden className="size-4" /> Quitar decisión
          </Boton>
        )}
      </div>
      {guardado && (
        <p role="status" className="inline-flex items-center gap-1.5 text-xs font-medium text-exito">
          <Check aria-hidden className="size-3.5" /> Decisión guardada.
        </p>
      )}
      <MensajeError>{error}</MensajeError>
      <p className="text-xs text-texto-2">La decisión queda registrada con tu usuario y la fecha. El sistema nunca decide por ti.</p>
    </div>
  );
}
