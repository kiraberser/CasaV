"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const marcas = [
  { id: "suacero", nombre: "Suacero", descripcion: "Acero y materiales metálicos" },
  { id: "truper", nombre: "Truper", descripcion: "Herramientas y equipos" },
  { id: "adhecym", nombre: "Adhecym", descripcion: "Adhesivos y selladores" },
  { id: "curacreto", nombre: "Curacreto", descripcion: "Curado de concreto" },
  { id: "mpower", nombre: "MPower", descripcion: "Materiales de construcción" },
  { id: "cipsa", nombre: "Cipsa", descripcion: "Productos para construcción" },
  { id: "aksi", nombre: "Aksi", descripcion: "Soluciones industriales" },
  { id: "panel-rey", nombre: "Panel Rey", descripcion: "Tablaroca y plafones" },
  { id: "holcim", nombre: "Holcim", descripcion: "Cemento y concreto" },
  { id: "calidra", nombre: "Calidra", descripcion: "Cal y productos derivados" },
  { id: "saint-gobain", nombre: "Saint-Gobain", descripcion: "Vidrio y aislamiento" },
  { id: "eureka", nombre: "Eureka", descripcion: "Materiales especializados" },
  { id: "ptm", nombre: "PTM", descripcion: "Productos técnicos y materiales" },
  { id: "pasa", nombre: "PASA", descripcion: "Prefabricados y acabados" },
  { id: "comex", nombre: "Comex", descripcion: "Pinturas y recubrimientos" },
];

const VISIBLE_DESKTOP = 4;
const INTERVAL_MS = 4000;

export function Marcas() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = marcas.length;

  const go = useCallback(
    (index: number) => {
      setCurrent(((index % total) + total) % total);
    },
    [total]
  );

  const prev = useCallback(() => go(current - 1), [current, go]);
  const next = useCallback(() => go(current + 1), [current, go]);

  useEffect(() => {
    if (!playing) return;
    timerRef.current = setInterval(() => go(current + 1), INTERVAL_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [playing, current, go]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next]);

  // Visible indices for desktop (sliding window)
  const visibleIndices = Array.from(
    { length: VISIBLE_DESKTOP },
    (_, i) => (current + i) % total
  );

  return (
    <section
      className="relative py-20 lg:py-28 bg-gcv-cream text-gcv-charcoal overflow-hidden border-y border-gcv-green/15"
      aria-label="Marcas colaboradoras"
      onMouseEnter={() => setPlaying(false)}
      onMouseLeave={() => setPlaying(true)}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex items-start justify-between mb-12 gap-6 flex-wrap">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-12 bg-gcv-green" aria-hidden />
              <span className="font-display text-[10px] tracking-[0.3em] uppercase text-gcv-green">
                Marcas y colaboradores
              </span>
            </div>
            <h2 className="font-serif font-light text-3xl lg:text-5xl leading-tight tracking-tightest max-w-2xl text-gcv-charcoal">
              Trabajamos con quienes{" "}
              <span className="italic text-gcv-green">también cumplen.</span>
            </h2>
          </div>

          {/* Counter */}
          <div
            className="shrink-0 self-end"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="font-display text-xs tracking-widest text-gcv-green">
              {current + 1}
            </span>
            <span className="font-display text-xs tracking-widest text-gcv-charcoal/30">
              {" "}/ {total}
            </span>
          </div>
        </div>

        {/* Carousel track */}
        <div className="relative">
          {/* Desktop: 4 cards */}
          <div
            className="hidden lg:grid grid-cols-4 gap-6"
            aria-label={`Mostrando marcas ${current + 1} a ${Math.min(current + VISIBLE_DESKTOP, total)} de ${total}`}
          >
            {visibleIndices.map((idx, pos) => {
              const marca = marcas[idx];
              return (
                <div
                  key={`${marca.id}-${pos}`}
                  className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-gcv-green/20 bg-white p-8 text-center transition-all duration-300 hover:border-gcv-green hover:shadow-lg hover:shadow-gcv-green/10"
                >
                  <div className="h-14 w-14 rounded-full bg-gcv-green/10 flex items-center justify-center text-gcv-green font-display font-bold text-lg group-hover:bg-gcv-green group-hover:text-white transition-colors">
                    {marca.nombre.charAt(0)}
                  </div>
                  <p className="font-display font-bold text-sm tracking-wide uppercase text-gcv-charcoal group-hover:text-gcv-green transition-colors">
                    {marca.nombre}
                  </p>
                  <p className="text-xs text-gcv-charcoal/50 leading-snug">
                    {marca.descripcion}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Mobile: 1 card */}
          <div className="lg:hidden flex items-center justify-center">
            <div className="group flex flex-col items-center justify-center gap-4 rounded-2xl border border-gcv-green/20 bg-white p-10 text-center w-full max-w-xs transition-all duration-300">
              <div className="h-20 w-20 rounded-full bg-gcv-green/10 flex items-center justify-center text-gcv-green font-display font-bold text-2xl">
                {marcas[current].nombre.charAt(0)}
              </div>
              <p className="font-display font-bold text-base tracking-wide uppercase text-gcv-charcoal">
                {marcas[current].nombre}
              </p>
              <p className="text-sm text-gcv-charcoal/50 leading-snug">
                {marcas[current].descripcion}
              </p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-10 flex items-center justify-between gap-6">
          {/* Prev / Next */}
          <div className="flex gap-3">
            <button
              onClick={prev}
              aria-label="Marca anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gcv-green/30 text-gcv-green transition-colors hover:bg-gcv-green hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gcv-green"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              aria-label="Siguiente marca"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gcv-green/30 text-gcv-green transition-colors hover:bg-gcv-green hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gcv-green"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Dot indicators */}
          <div
            className="flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Navegar a marca"
          >
            {marcas.map((marca, i) => (
              <button
                key={marca.id}
                role="tab"
                aria-selected={i === current}
                aria-label={`Ir a ${marca.nombre}`}
                onClick={() => go(i)}
                className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gcv-green ${
                  i === current
                    ? "w-6 bg-gcv-green"
                    : "w-2 bg-gcv-green/25 hover:bg-gcv-green/50"
                }`}
              />
            ))}
          </div>

          {/* Play/Pause */}
          <button
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pausar rotación automática" : "Reanudar rotación automática"}
            className="text-xs font-display tracking-widest uppercase text-gcv-green/60 hover:text-gcv-green transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gcv-green rounded"
          >
            {playing ? "Pausar" : "Reanudar"}
          </button>
        </div>
      </div>
    </section>
  );
}
