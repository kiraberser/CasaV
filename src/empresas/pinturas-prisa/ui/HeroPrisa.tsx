import { WordmarkPrisa } from "./WordmarkPrisa";

export function HeroPrisa() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center bg-prisa-navy text-prisa-white overflow-hidden"
    >
      {/* Bandas decorativas suaves */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, transparent 0 60px, rgba(255,255,255,0.4) 60px 61px)",
        }}
        aria-hidden
      />

      {/* Splash de color en esquina */}
      <div
        className="absolute -top-20 -right-20 w-96 h-96 rounded-full pointer-events-none opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, #F39200 0%, transparent 70%)",
        }}
        aria-hidden
      />
      <div
        className="absolute -bottom-32 -left-20 w-[28rem] h-[28rem] rounded-full pointer-events-none opacity-25 blur-3xl"
        style={{
          background: "radial-gradient(circle, #E30613 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full pt-32 pb-16 lg:pt-40 lg:pb-24 text-center">
        <div className="flex items-center justify-center gap-3 mb-12 lg:mb-16">
          <span className="h-px w-12 bg-prisa-yellow" aria-hidden />
          <span className="font-prisa-body text-[10px] tracking-[0.5em] uppercase text-prisa-yellow">
            División · Pinturas
          </span>
          <span className="h-px w-12 bg-prisa-yellow" aria-hidden />
        </div>

        <WordmarkPrisa tamano="xl" className="mb-12 lg:mb-16" />

        <p className="font-prisa-body text-lg lg:text-2xl text-prisa-white/90 max-w-2xl mx-auto leading-relaxed mb-10 mt-12 lg:mt-16">
          Pinturas, impermeabilizantes y acabados profesionales para que cada
          obra termine como debe terminar: <span className="font-semibold">bien</span>.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contacto"
            className="inline-flex items-center gap-3 px-8 py-4 bg-prisa-yellow text-prisa-navy font-prisa-display font-bold text-sm uppercase tracking-[0.2em] rounded-full hover:bg-prisa-orange transition-colors"
          >
            Cotizar pintura
            <span aria-hidden>→</span>
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center gap-3 px-8 py-4 border-2 border-prisa-white/40 text-prisa-white font-prisa-body font-medium text-sm uppercase tracking-[0.2em] rounded-full hover:border-prisa-white transition-colors"
          >
            Ver línea
          </a>
        </div>
      </div>

      {/* Banda inferior tricolor */}
      <div className="absolute bottom-0 left-0 right-0 flex h-2" aria-hidden>
        <div className="flex-1 bg-prisa-red" />
        <div className="flex-1 bg-prisa-coral" />
        <div className="flex-1 bg-prisa-orange" />
      </div>
    </section>
  );
}
