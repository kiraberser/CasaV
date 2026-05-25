"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";

type Maquina = {
  id: string;
  tipo: string;
  modelo: string;
  imagen: string;
  categoria: string;
  specs: { label: string; valor: string }[];
};

const maquinas: Maquina[] = [
  {
    id: "retro-martillo",
    tipo: "Retroexcavadora B80C 4×4",
    modelo: "Martillo",
    imagen: "/imagenes/heyna/RetroExcavadoraB80C4X4MARTILLO.jpeg",
    categoria: "Excavación",
    specs: [
      { label: "Motor", valor: "80 HP" },
      { label: "Peso", valor: "8,200 kg" },
      { label: "Prof.", valor: "4.3 m" },
    ],
  },
  {
    id: "retro-extension",
    tipo: "Retroexcavadora B80C 4×4",
    modelo: "Extensión",
    imagen: "/imagenes/heyna/RetroExcavadoraB80C4X4EXTENSION.jpeg",
    categoria: "Excavación",
    specs: [
      { label: "Motor", valor: "80 HP" },
      { label: "Peso", valor: "8,400 kg" },
      { label: "Alcance", valor: "6.5 m" },
    ],
  },
  {
    id: "mini-cargador",
    tipo: "Mini-Cargador",
    modelo: "318-E",
    imagen: "/imagenes/heyna/MiniCargador318-E.jpeg",
    categoria: "Carga",
    specs: [
      { label: "Motor", valor: "65 HP" },
      { label: "Capacidad", valor: "680 kg" },
      { label: "Peso", valor: "3,200 kg" },
    ],
  },
  {
    id: "generador",
    tipo: "Generador de Luz",
    modelo: "GEN",
    imagen: "/imagenes/heyna/GeneradorDeLuxGEN.jpeg",
    categoria: "Energía",
    specs: [
      { label: "Potencia", valor: "10 kVA" },
      { label: "Fase", valor: "Trifásico" },
      { label: "Combustible", valor: "Diésel" },
    ],
  },
  {
    id: "bailarina",
    tipo: "Bailarina Compactadora",
    modelo: "BA700H",
    imagen: "/imagenes/heyna/BailarinaCompactadoraBA700H.jpeg",
    categoria: "Compactación",
    specs: [
      { label: "Motor", valor: "4 HP" },
      { label: "Fuerza", valor: "13 kN" },
      { label: "Peso", valor: "72 kg" },
    ],
  },
  {
    id: "martillo-demoledor",
    tipo: "Martillo Demoledor",
    modelo: "D25980",
    imagen: "/imagenes/heyna/MartilloDemoledorD25980.jpeg",
    categoria: "Demolición",
    specs: [
      { label: "Potencia", valor: "2,100 W" },
      { label: "Impacto", valor: "62 J" },
      { label: "Peso", valor: "13 kg" },
    ],
  },
  {
    id: "resolvedora",
    tipo: "Resolvedora",
    modelo: "Ultra-10",
    imagen: "/imagenes/heyna/ResolvedoraUltra-10.jpeg",
    categoria: "Corte",
    specs: [
      { label: "Potencia", valor: "2,400 W" },
      { label: "Disco", valor: '10"' },
      { label: "Peso", valor: "5.5 kg" },
    ],
  },
  {
    id: "kit-andamios",
    tipo: "Kit de Andamios",
    modelo: "Industrial",
    imagen: "/imagenes/heyna/KitDeAndamios.jpeg",
    categoria: "Estructura",
    specs: [
      { label: "Carga máx", valor: "450 kg" },
      { label: "Altura", valor: "8 m" },
      { label: "Tipo", valor: "Multidirec." },
    ],
  },
];

function ModalMaquina({
  maquina,
  onClose,
}: {
  maquina: Maquina;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <div
        className="relative max-w-3xl w-full bg-heyna-slate rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-heyna-orange transition-colors text-xl"
          aria-label="Cerrar"
        >
          ✕
        </button>

        <div className="relative aspect-[16/10] bg-gray-900">
          <Image
            src={maquina.imagen}
            alt={`${maquina.tipo} ${maquina.modelo}`}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 768px"
            priority
          />
        </div>

        <div className="p-6 lg:p-8">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <span className="inline-block px-3 py-1 bg-heyna-orange text-white text-[10px] font-heyna-body font-bold uppercase tracking-wider rounded-full mb-3">
                {maquina.categoria}
              </span>
              <p className="font-heyna-body text-xs tracking-[0.2em] uppercase text-heyna-gray">
                {maquina.tipo}
              </p>
              <h3 className="font-heyna-display font-bold text-3xl uppercase tracking-tight text-white mt-1">
                {maquina.modelo}
              </h3>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/20 rounded-full shrink-0">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                Disponible
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-5 border-t border-white/10">
            {maquina.specs.map((spec) => (
              <div key={spec.label}>
                <p className="text-[10px] font-heyna-body uppercase tracking-wider text-heyna-gray">
                  {spec.label}
                </p>
                <p className="text-lg font-heyna-display font-bold text-white mt-1">
                  {spec.valor}
                </p>
              </div>
            ))}
          </div>

          <a
            href="#contacto"
            className="flex items-center justify-center gap-2 w-full mt-6 py-3.5 bg-heyna-orange text-white text-sm font-heyna-display font-bold uppercase tracking-widest rounded-lg hover:bg-heyna-orange-dark transition-colors"
          >
            Cotizar este equipo
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export function MaquinariaHeyna() {
  const [selected, setSelected] = useState<Maquina | null>(null);

  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <section
      id="maquinaria"
      className="relative bg-heyna-gray-light py-24 lg:py-32 overflow-hidden"
    >
      <div
        className="absolute inset-0 heyna-tire-track pointer-events-none"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-6">
          <span
            className="h-1 w-12 bg-heyna-orange rounded-full"
            aria-hidden
          />
          <span className="font-heyna-body text-[10px] tracking-[0.4em] uppercase text-heyna-orange font-semibold">
            Capítulo 01 · Flota disponible
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          <h2 className="lg:col-span-7 font-heyna-display font-bold text-4xl lg:text-6xl uppercase leading-[0.95] tracking-tight text-heyna-slate">
            Maquinaria lista.
            <br />
            <span className="text-heyna-orange">Lista para tu obra.</span>
          </h2>
          <p className="lg:col-span-4 lg:col-start-9 font-heyna-body font-light text-base lg:text-lg leading-relaxed text-heyna-gray self-end">
            Flota propia verificada. Cada equipo sale a obra con operador
            certificado, bitácora de mantenimiento al día y disponibilidad
            confirmada.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {maquinas.map((m) => (
            <TarjetaMaquina
              key={m.id}
              maquina={m}
              onClick={() => setSelected(m)}
            />
          ))}
        </div>

        <div className="mt-14 flex items-center gap-6 flex-wrap">
          <a
            href="#contacto"
            className="inline-flex items-center gap-3 px-8 py-4 bg-heyna-orange text-white font-heyna-display font-bold text-sm uppercase tracking-widest hover:bg-heyna-orange-dark transition-colors rounded-lg shadow-lg shadow-heyna-orange/25"
          >
            Cotizar equipo
            <span aria-hidden>→</span>
          </a>
          <span className="font-heyna-body text-xs text-heyna-gray tracking-widest uppercase">
            Respuesta en menos de 24 h
          </span>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-2" aria-hidden>
        <div
          className="h-full"
          style={{
            background:
              "repeating-linear-gradient(90deg, #FF3D00 0px, #FF3D00 20px, #D63400 20px, #D63400 40px)",
          }}
        />
      </div>

      {selected && <ModalMaquina maquina={selected} onClose={closeModal} />}
    </section>
  );
}

function TarjetaMaquina({
  maquina,
  onClick,
}: {
  maquina: Maquina;
  onClick: () => void;
}) {
  return (
    <article
      onClick={onClick}
      className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1 cursor-pointer"
    >
      <div
        className="h-1 bg-gradient-to-r from-heyna-orange to-heyna-orange-light"
        aria-hidden
      />

      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <Image
          src={maquina.imagen}
          alt={`${maquina.tipo} ${maquina.modelo}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 px-3 py-1 bg-heyna-orange text-white text-[10px] font-heyna-body font-bold uppercase tracking-wider rounded-full shadow-sm">
          {maquina.categoria}
        </div>

        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-full shadow-sm">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[9px] font-heyna-body font-bold text-heyna-slate uppercase tracking-wider">
            Disponible
          </span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white bg-heyna-orange px-4 py-2 rounded-full text-xs font-heyna-display font-bold uppercase tracking-wider shadow-lg">
            Ver detalle
          </span>
        </div>
      </div>

      <div className="p-5">
        <p className="font-heyna-body text-[10px] tracking-[0.2em] uppercase text-heyna-gray mb-1">
          {maquina.tipo}
        </p>
        <h3 className="font-heyna-display font-bold text-2xl uppercase tracking-tight leading-tight text-heyna-slate mb-4">
          {maquina.modelo}
        </h3>

        <div className="grid grid-cols-3 gap-2 mb-5 pt-4 border-t border-gray-100">
          {maquina.specs.map((spec) => (
            <div key={spec.label}>
              <p className="text-[9px] font-heyna-body uppercase tracking-wider text-heyna-gray">
                {spec.label}
              </p>
              <p className="text-sm font-heyna-display font-bold text-heyna-slate leading-tight mt-0.5">
                {spec.valor}
              </p>
            </div>
          ))}
        </div>

        <span className="flex items-center justify-center gap-2 w-full py-3 bg-heyna-slate text-white text-xs font-heyna-display font-bold uppercase tracking-widest rounded-lg group-hover:bg-heyna-orange transition-colors">
          Cotizar
          <span aria-hidden className="text-sm">
            →
          </span>
        </span>
      </div>
    </article>
  );
}
