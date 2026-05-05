"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "cv-cookies-decision";

type Decision = "aceptadas" | "rechazadas" | null;

export function BannerCookies() {
  const [decision, setDecision] = useState<Decision>(null);
  const [hidratado, setHidratado] = useState(false);

  useEffect(() => {
    try {
      const guardado = window.localStorage.getItem(STORAGE_KEY) as Decision;
      setDecision(guardado);
    } catch {
      // localStorage no disponible: tratar como no decidido
      setDecision(null);
    }
    setHidratado(true);
  }, []);

  function decidir(valor: "aceptadas" | "rechazadas") {
    setDecision(valor);
    try {
      window.localStorage.setItem(STORAGE_KEY, valor);
    } catch {
      // ignorar
    }
  }

  if (!hidratado || decision !== null) return null;

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed bottom-0 inset-x-0 z-50 p-4 lg:p-6"
    >
      <div className="max-w-5xl mx-auto bg-white text-gcv-charcoal border border-gcv-line rounded-2xl shadow-2xl shadow-black/20 p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
          <div className="flex-1">
            <div className="font-display text-[10px] tracking-widest uppercase text-gcv-green mb-2">
              Cookies y privacidad
            </div>
            <p className="text-sm leading-relaxed text-gcv-graphite">
              Usamos cookies para entender cómo navegas y mejorar tu experiencia.
              Tu información se trata conforme a la{" "}
              <a
                href="/aviso-de-privacidad"
                className="underline underline-offset-2 hover:text-gcv-green transition-colors"
              >
                LFPDPPP
              </a>
              . Puedes elegir cuáles aceptar.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => decidir("rechazadas")}
              className="px-5 py-2.5 text-sm border border-gcv-line rounded-full hover:border-gcv-green hover:text-gcv-green transition-colors"
            >
              Solo esenciales
            </button>
            <button
              onClick={() => decidir("aceptadas")}
              className="px-5 py-2.5 text-sm bg-gcv-green text-white rounded-full hover:bg-gcv-greenDeep transition-colors"
            >
              Aceptar todas
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
