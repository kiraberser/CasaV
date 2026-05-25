"use client";

import Link from "next/link";
import Image from "next/image";
import { divisiones } from "@/empresas";
import type { Empresa } from "@/empresas";

export function Divisiones() {
  return (
    <section
      id="divisiones"
      className="relative py-24 lg:py-40 bg-gcv-cream text-gcv-charcoal overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-12">
          <span className="h-px w-12 bg-gcv-green" aria-hidden />
          <span className="font-display text-[10px] tracking-[0.3em] uppercase text-gcv-green">
            Capítulo 03 · Tres divisiones
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-20">
          <h2 className="lg:col-span-7 font-serif font-light text-5xl lg:text-7xl leading-[1.05] tracking-tightest text-gcv-charcoal">
            Especialización,
            <br />
            <span className="italic text-gcv-green">no improvisación.</span>
          </h2>
          <p className="lg:col-span-5 lg:col-start-8 text-lg text-gcv-graphite leading-relaxed self-end">
            Cada división tiene su propio equipo, sus propios procesos y su
            propia identidad. Eso es lo que nos permite cumplir, una y otra vez,
            sin margen de error.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {divisiones.map((division, idx) => (
            <TarjetaDivision
              key={division.id}
              division={division}
              indice={idx + 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function TarjetaDivision({
  division,
  indice,
}: {
  division: Empresa;
  indice: number;
}) {
  return (
    <article
      className="group relative overflow-hidden rounded-3xl h-[420px] cursor-pointer transition-all hover:scale-[1.02]"
      style={{
        background: division.identidad.fondoPrincipal,
        color: division.identidad.textoSobreFondo,
      }}
    >
      {/* Decorative number */}
      <div
        className="absolute top-6 right-6 font-display text-7xl opacity-10 leading-none"
        aria-hidden
      >
        0{indice}
      </div>

      {/* Default state: logo centered */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-8 transition-opacity duration-300 group-hover:opacity-0">
        <div className="w-28 h-28 lg:w-36 lg:h-36 rounded-2xl flex items-center justify-center mb-6 bg-white/10 backdrop-blur-sm">
          <Image
            src={division.logo}
            alt={`Logo ${division.nombre}`}
            width={144}
            height={144}
            className="object-contain w-full h-full p-2"
            unoptimized
          />
        </div>
        <h3 className="font-serif font-light text-2xl lg:text-3xl text-center leading-tight tracking-tightest">
          {division.nombre}
        </h3>
        <p
          className="font-display text-[10px] tracking-[0.3em] uppercase mt-3 opacity-70"
          style={{ color: division.identidad.acento }}
        >
          {division.giro}
        </p>
      </div>

      {/* Hover state: info revealed */}
      <div className="absolute inset-0 flex flex-col justify-between p-7 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/10 backdrop-blur-sm">
              <Image
                src={division.logo}
                alt=""
                width={48}
                height={48}
                className="object-contain w-full h-full p-1"
                unoptimized
                aria-hidden
              />
            </div>
            <div>
              <h3 className="font-serif font-light text-xl leading-tight">
                {division.nombre}
              </h3>
              <p
                className="text-[10px] tracking-widest uppercase opacity-70"
                style={{ color: division.identidad.acento }}
              >
                {division.giro}
              </p>
            </div>
          </div>

          <p className="text-sm opacity-80 leading-relaxed mb-5">
            {division.descripcionCorta}
          </p>

          <ul className="space-y-1.5">
            {division.servicios.slice(0, 4).map((s) => (
              <li key={s} className="flex items-start gap-2 text-xs opacity-75">
                <span style={{ color: division.identidad.acento }} aria-hidden>
                  ▸
                </span>
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <a
            href={`tel:${division.telefonoFormatoLink}`}
            className="text-xs opacity-70 hover:opacity-100 transition-opacity"
          >
            {division.telefono}
          </a>
          <Link
            href={`/${division.id}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-xs transition-all"
            style={{
              background: division.identidad.acento,
              color: division.identidad.fondoSecundario,
            }}
          >
            Conocer más →
          </Link>
        </div>
      </div>
    </article>
  );
}
