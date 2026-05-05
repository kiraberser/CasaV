import { WordmarkHeyna } from "./WordmarkHeyna";

export function HeroHeyna() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center bg-heyna-black text-heyna-white overflow-hidden"
    >
      {/* Líneas brutalistas decorativas */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
        aria-hidden
      />
      <div
        className="absolute top-0 left-0 right-0 h-px bg-heyna-white/40"
        aria-hidden
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px bg-heyna-white/40"
        aria-hidden
      />

      <div className="absolute top-24 right-6 lg:right-12 font-heyna-display font-bold text-[120px] lg:text-[240px] leading-none opacity-[0.04] select-none pointer-events-none">
        01
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="flex items-center gap-3 mb-12 lg:mb-16">
          <span className="h-px w-12 bg-heyna-white" aria-hidden />
          <span className="font-heyna-body text-[10px] tracking-[0.4em] uppercase opacity-70">
            División · Maquinaria
          </span>
        </div>

        <WordmarkHeyna className="mb-12 lg:mb-20 items-start" />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7">
            <h1 className="font-heyna-display font-bold text-4xl lg:text-6xl leading-[0.95] tracking-tight mb-8 uppercase">
              Maquinaria lista.
              <br />
              <span className="opacity-60">Obra que avanza.</span>
            </h1>
            <p className="font-heyna-body font-light text-base lg:text-xl leading-relaxed opacity-80 max-w-xl mb-10">
              Renta de maquinaria pesada y equipo menor para obra civil, vivienda
              e infraestructura. Flota verificada, operadores certificados,
              respuesta medible.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contacto"
                className="inline-flex items-center gap-3 px-8 py-4 bg-heyna-white text-heyna-black font-bold text-sm uppercase tracking-[0.2em] hover:bg-heyna-chrome transition-colors"
              >
                [ Cotizar equipo ]
                <span aria-hidden>→</span>
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center gap-3 px-8 py-4 border border-heyna-white/30 text-heyna-white font-medium text-sm uppercase tracking-[0.2em] hover:border-heyna-white transition-colors"
              >
                Ver flota
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-heyna-white/20 lg:pl-8 grid grid-cols-2 gap-6 lg:gap-8 self-end">
            <Stat numero="500+" label="Obras servidas" />
            <Stat numero="24h" label="Tiempo de respuesta" />
            <Stat numero="100%" label="Operadores certificados" />
            <Stat numero="25" label="Años de operación" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ numero, label }: { numero: string; label: string }) {
  return (
    <div>
      <div className="font-heyna-display font-bold text-3xl lg:text-5xl leading-none mb-2">
        {numero}
      </div>
      <div className="font-heyna-body text-[10px] uppercase tracking-[0.3em] opacity-60">
        {label}
      </div>
    </div>
  );
}
