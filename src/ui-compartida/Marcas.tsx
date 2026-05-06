"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const IMG_URL =
  "https://whitesmoke-caterpillar-904490.hostingersite.com/imagenes/Marcas/Marcas.jpeg";
const IMG_W = 1358;
const IMG_H = 679;
const CARD_W = 240;
const CARD_H = 140;

// cx/cy = center del logo en la imagen original (px); zoom = ancho visible (px)
const marcas = [
  { id: "suacero",     nombre: "Suacero",      descripcion: "Acero y materiales metálicos",     cx: 184,  cy: 181, zoom: 320 },
  { id: "truper",      nombre: "Truper",        descripcion: "Herramientas y equipos",           cx: 558,  cy: 124, zoom: 280 },
  { id: "cipsa",       nombre: "Cipsa",         descripcion: "Productos para construcción",      cx: 530,  cy: 243, zoom: 200 },
  { id: "adhecym",     nombre: "Adhecym",       descripcion: "Adhesivos y selladores",           cx: 852,  cy: 153, zoom: 300 },
  { id: "aksi",        nombre: "Aksi",          descripcion: "Soluciones industriales",          cx: 852,  cy: 266, zoom: 250 },
  { id: "curacreto",   nombre: "Curacreto",     descripcion: "Curado de concreto",               cx: 1198, cy: 187, zoom: 300 },
  { id: "mpower",      nombre: "MPower",        descripcion: "Materiales de construcción",       cx: 188,  cy: 334, zoom: 280 },
  { id: "calidra",     nombre: "Calidra",       descripcion: "Cal y productos derivados",        cx: 530,  cy: 356, zoom: 280 },
  { id: "saint-gobain",nombre: "Saint-Gobain",  descripcion: "Vidrio y aislamiento",             cx: 864,  cy: 419, zoom: 330 },
  { id: "panel-rey",   nombre: "Panel Rey",     descripcion: "Tablaroca y plafones",             cx: 1215, cy: 351, zoom: 300 },
  { id: "holcim",      nombre: "Holcim",        descripcion: "Cemento y concreto",               cx: 180,  cy: 453, zoom: 280 },
  { id: "pasa",        nombre: "PASA",          descripcion: "Prefabricados y acabados",         cx: 525,  cy: 503, zoom: 250 },
  { id: "eureka",      nombre: "Eureka",        descripcion: "Materiales especializados",        cx: 1215, cy: 464, zoom: 280 },
  { id: "ptm",         nombre: "PTM",           descripcion: "Productos técnicos y materiales",  cx: 180,  cy: 526, zoom: 250 },
];

type Marca = typeof marcas[0];

function logoStyle(m: Marca) {
  const scale = CARD_W / m.zoom;
  return {
    backgroundImage: `url(${IMG_URL})`,
    backgroundSize: `${Math.round(IMG_W * scale)}px ${Math.round(IMG_H * scale)}px`,
    backgroundPosition: `${Math.round(CARD_W / 2 - m.cx * scale)}px ${Math.round(CARD_H / 2 - m.cy * scale)}px`,
    backgroundRepeat: "no-repeat" as const,
    backgroundColor: "#fff",
  };
}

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
        <div className="hidden lg:grid grid-cols-4 gap-5">
          {visibleIndices.map((idx, pos) => {
            const m = marcas[idx];
            return (
              <div
                key={`${m.id}-${pos}`}
                className="group rounded-2xl border border-gcv-green/20 overflow-hidden shadow-sm hover:border-gcv-green hover:shadow-md transition-all duration-300"
              >
                {/* Logo sprite */}
                <div
                  className="w-full transition-transform duration-300 group-hover:scale-105"
                  style={{ height: CARD_H, ...logoStyle(m) }}
                  role="img"
                  aria-label={m.nombre}
                />
                {/* Label */}
                <div className="bg-white px-4 py-3 border-t border-gcv-green/10">
                  <p className="font-display font-bold text-xs tracking-wide uppercase text-gcv-charcoal group-hover:text-gcv-green transition-colors">
                    {m.nombre}
                  </p>
                  <p className="text-[11px] text-gcv-charcoal/50 leading-snug mt-0.5">
                    {m.descripcion}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile: 1 card */}
        <div className="lg:hidden flex justify-center">
          <div className="rounded-2xl border border-gcv-green/20 overflow-hidden shadow-sm w-full max-w-xs">
            <div
              style={{ height: CARD_H + 20, ...logoStyle(marcas[current]) }}
              role="img"
              aria-label={marcas[current].nombre}
            />
            <div className="bg-white px-4 py-3 border-t border-gcv-green/10 text-center">
              <p className="font-display font-bold text-xs tracking-wide uppercase text-gcv-charcoal">
                {marcas[current].nombre}
              </p>
              <p className="text-[11px] text-gcv-charcoal/50 leading-snug mt-0.5">
                {marcas[current].descripcion}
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
