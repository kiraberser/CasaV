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
            Cada división tiene su propio equipo, sus propios procesos y su propia
            identidad. Eso es lo que nos permite cumplir, una y otra vez, sin
            margen de error.
          </p>
        </div>

        <div className="space-y-6">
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
  const estilos: React.CSSProperties = {
    background: division.identidad.fondoPrincipal,
    color: division.identidad.textoSobreFondo,
  };

  return (
    <article
      style={estilos}
      className="group relative overflow-hidden rounded-3xl p-8 lg:p-12 transition-all hover:scale-[1.005]"
    >
      {/* Decorative corner number */}
      <div
        className="absolute top-8 right-8 lg:top-12 lg:right-12 font-display text-7xl lg:text-9xl opacity-10 leading-none"
        aria-hidden
      >
        0{indice}
      </div>

      <div className="grid lg:grid-cols-12 gap-8 relative">
        <div className="lg:col-span-3 flex items-start">
          <LogoDivision division={division} />
        </div>

        <div className="lg:col-span-6">
          <p
            className="font-display text-[10px] tracking-[0.3em] uppercase opacity-70 mb-4"
            style={{ color: division.identidad.acento }}
          >
            {division.giro}
          </p>
          <h3 className="font-serif font-light text-3xl lg:text-5xl leading-tight mb-4 tracking-tightest">
            {division.nombre}
          </h3>
          <p className="text-base lg:text-lg opacity-80 leading-relaxed mb-6">
            {division.descripcionLarga}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mb-8">
            {division.servicios.map((servicio) => (
              <li
                key={servicio}
                className="flex items-start gap-2 text-sm opacity-80"
              >
                <span aria-hidden style={{ color: division.identidad.acento }}>
                  ▸
                </span>
                {servicio}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${division.telefonoFormatoLink}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-sm rounded-full text-sm hover:bg-white/20 transition-colors"
            >
              📞 {division.telefono}
            </a>
            <a
              href={`mailto:${division.email}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-sm rounded-full text-sm hover:bg-white/20 transition-colors"
            >
              ✉ {division.email}
            </a>
          </div>
        </div>

        <div className="lg:col-span-3 flex lg:justify-end items-end">
          <Link
            href={`/${division.id}`}
            className="group/btn inline-flex items-center gap-3 px-6 py-3 rounded-full font-semibold text-sm transition-all"
            style={{
              background: division.identidad.acento,
              color: division.identidad.fondoSecundario,
            }}
          >
            Conocer {division.nombre.split(" ")[0]}
            <span
              className="transition-transform group-hover/btn:translate-x-1"
              aria-hidden
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}

function LogoDivision({ division }: { division: Empresa }) {
  const esBrillante =
    division.identidad.fondoPrincipal.toLowerCase() !== "#0a0a0a" &&
    division.identidad.fondoPrincipal.toLowerCase() !== "#0a0e13" &&
    division.identidad.fondoPrincipal.toLowerCase() !== "#15366b" &&
    !division.identidad.fondoPrincipal.startsWith("#0");

  return (
    <div
      className="rounded-2xl p-4 w-32 h-32 lg:w-40 lg:h-40 flex items-center justify-center overflow-hidden"
      style={{
        background: esBrillante ? "transparent" : "rgba(255,255,255,0.1)",
        backdropFilter: esBrillante ? undefined : "blur(8px)",
      }}
    >
      <Image
        src={division.logo}
        alt={`Logo ${division.nombre}`}
        width={160}
        height={160}
        className="object-contain w-full h-full"
        style={esBrillante ? { mixBlendMode: "screen" } : undefined}
        unoptimized
      />
    </div>
  );
}
