"use client";

import Image from "next/image";
import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const marcas = [
  { id: "suacero",     nombre: "Suacero",       imagen: "/marcas/Suacero.webp" },
  { id: "truper",      nombre: "Truper",        imagen: "/marcas/Truper.webp" },
  { id: "cipsa",       nombre: "Cipsa",         imagen: "/marcas/Cipsa.webp" },
  { id: "adhecym",     nombre: "Adhecym",       imagen: "/marcas/Adhecym.webp" },
  { id: "aksi",        nombre: "Aksi",          imagen: "/marcas/Aksi.webp" },
  { id: "curacreto",   nombre: "Curacreto",     imagen: "/marcas/Curacreto.webp" },
  { id: "mpower",      nombre: "MPower",        imagen: "/marcas/Mpower.webp" },
  { id: "calidra",     nombre: "Calidra",       imagen: "/marcas/Calidra.webp" },
  { id: "saint-gobain",nombre: "Saint-Gobain",  imagen: "/marcas/SaintGobain.webp" },
  { id: "panel-rey",   nombre: "Panel Rey",     imagen: "/marcas/PanelRey.webp" },
  { id: "holcim",      nombre: "Holcim",        imagen: "/marcas/Holcim.webp" },
  { id: "pasa",        nombre: "PASA",          imagen: "/marcas/PASA.webp" },
  { id: "eureka",      nombre: "Eureka",        imagen: "/marcas/Eureka.webp" },
  { id: "ptm",         nombre: "PTM",           imagen: "/marcas/PTM.webp" },
  { id: "indar",       nombre: "Indar",         imagen: "/marcas/Indar.webp" },
  { id: "quaker-state",nombre: "Quaker State",  imagen: "/marcas/QuakerState.webp" },
];

type Marca = typeof marcas[0];

const VISIBLE_DESKTOP = 4;
const INTERVAL_MS = 4000;

export function Marcas() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = marcas.length;

  const go = useCallback(
    (index: number) => setCurrent(((index % total) + total) % total),
    [total]
  );
  const prev = useCallback(() => go(current - 1), [current, go]);
  const next = useCallback(() => go(current + 1), [current, go]);

  useEffect(() => {
    if (!playing) return;
    timerRef.current = setInterval(() => go(current + 1), INTERVAL_MS);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [playing, current, go]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next]);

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

          <div className="shrink-0 self-end" aria-live="polite" aria-atomic="true">
            <span className="font-display text-xs tracking-widest text-gcv-green">
              {current + 1}
            </span>
            <span className="font-display text-xs tracking-widest text-gcv-charcoal/30">
              {" "}/ {total}
            </span>
          </div>
        </div>

        {/* Desktop: 4 cards */}
        <div className="hidden lg:grid grid-cols-4 gap-6">
          {visibleIndices.map((idx, pos) => {
            const m = marcas[idx];
            return (
              <div
                key={`${m.id}-${pos}`}
                className="group rounded-2xl border border-gcv-green/15 overflow-hidden shadow-sm hover:border-gcv-green hover:shadow-lg transition-all duration-300 bg-white flex flex-col"
              >
                {/* Logo container with white background */}
                <div className="flex-1 bg-white p-6 flex items-center justify-center overflow-hidden group-hover:bg-gcv-green/5 transition-colors duration-300">
                  <Image
                    src={m.imagen}
                    alt={m.nombre}
                    width={160}
                    height={100}
                    className="object-contain transition-transform duration-300 group-hover:scale-110 h-[100px] w-auto"
                  />
                </div>
                {/* Label */}
                <div className="bg-white px-4 py-3 border-t border-gcv-green/10">
                  <p className="font-display font-bold text-xs tracking-wide uppercase text-gcv-charcoal group-hover:text-gcv-green transition-colors text-center">
                    {m.nombre}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile: 1 card */}
        <div className="lg:hidden flex justify-center">
          <div className="rounded-2xl border border-gcv-green/15 overflow-hidden shadow-sm w-full max-w-xs bg-white flex flex-col">
            <div className="bg-white p-8 flex items-center justify-center min-h-[180px]">
              <Image
                src={marcas[current].imagen}
                alt={marcas[current].nombre}
                width={160}
                height={100}
                className="object-contain h-[100px] w-auto"
              />
            </div>
            <div className="bg-white px-4 py-3 border-t border-gcv-green/10 text-center">
              <p className="font-display font-bold text-xs tracking-wide uppercase text-gcv-charcoal">
                {marcas[current].nombre}
              </p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex gap-3">
            <button
              onClick={prev}
              aria-label="Marca anterior"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gcv-green/30 text-gcv-green hover:bg-gcv-green hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gcv-green"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              aria-label="Siguiente marca"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gcv-green/30 text-gcv-green hover:bg-gcv-green hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gcv-green"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-1.5" role="tablist" aria-label="Navegar a marca">
            {marcas.map((m, i) => (
              <button
                key={m.id}
                role="tab"
                aria-selected={i === current}
                aria-label={`Ir a ${m.nombre}`}
                onClick={() => go(i)}
                className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gcv-green ${
                  i === current ? "w-5 bg-gcv-green" : "w-1.5 bg-gcv-green/25 hover:bg-gcv-green/50"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pausar rotación" : "Reanudar rotación"}
            className="text-[11px] font-display tracking-widest uppercase text-gcv-green/50 hover:text-gcv-green transition-colors focus-visible:outline-none rounded"
          >
            {playing ? "Pausar" : "Reanudar"}
          </button>
        </div>
      </div>
    </section>
  );
}
