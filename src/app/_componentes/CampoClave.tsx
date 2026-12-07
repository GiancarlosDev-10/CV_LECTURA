"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState, type ComponentProps } from "react";

export function CampoClave({
  etiqueta,
  ayuda,
  error,
  id,
  ...props
}: Omit<ComponentProps<"input">, "type"> & { etiqueta: string; ayuda?: string; error?: string; id: string }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {etiqueta}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : ayuda ? `${id}-ayuda` : undefined}
          className="w-full rounded-lg border border-slate-300 bg-superficie py-2 pl-3 pr-10 text-sm transition-colors hover:border-slate-400 aria-invalid:border-error"
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
          title={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
          className="absolute inset-y-0 right-0 inline-flex items-center px-3 text-texto-2 transition-colors hover:text-texto"
        >
          {visible ? <EyeOff aria-hidden className="size-4" /> : <Eye aria-hidden className="size-4" />}
        </button>
      </div>
      {ayuda && !error && (
        <p id={`${id}-ayuda`} className="text-xs text-texto-2">
          {ayuda}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-xs font-medium text-error">
          {error}
        </p>
      )}
    </div>
  );
}
