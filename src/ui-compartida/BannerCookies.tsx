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
      <div className="max-w-5xl mx-auto bg-cv-paper text-cv-obsidian border border-cv-obsidian/10 rounded-2xl shadow-2xl shadow-black/40 p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
          <div className="flex-1">
            <div className="font-display text-[10px] tracking-widest uppercase text-cv-rust mb-2">
              Cookies y privacidad
            </div>
            <p className="text-sm leading-relaxed text-cv-steel">
              Usamos cookies para entender cómo navegas y mejorar tu experiencia.
              Tu información se trata conforme a la{" "}
              <a
                href="/aviso-de-privacidad"
                className="underline underline-offset-2 hover:text-cv-obsidian"
              >
                LFPDPPP
              </a>
              . Puedes elegir cuáles aceptar.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => decidir("rechazadas")}
              className="px-5 py-2.5 text-sm border border-cv-obsidian/20 rounded-full hover:bg-cv-obsidian/5 transition-colors"
            >
              Solo esenciales
            </button>
            <button
              onClick={() => decidir("aceptadas")}
              className="px-5 py-2.5 text-sm bg-cv-obsidian text-cv-paper rounded-full hover:bg-cv-steel transition-colors"
            >
              Aceptar todas
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
