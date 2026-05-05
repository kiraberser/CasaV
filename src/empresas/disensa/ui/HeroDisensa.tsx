import { WordmarkDisensa } from "./WordmarkDisensa";

export function HeroDisensa() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center bg-disensa-red text-disensa-white overflow-hidden"
    >
      {/* Patrón sutil de puntos */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.7) 2px, transparent 2px)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden
      />

      {/* Splash amarillo desenfocado */}
      <div
        className="absolute -top-40 -right-40 w-[32rem] h-[32rem] rounded-full pointer-events-none opacity-25 blur-3xl"
        style={{
          background: "radial-gradient(circle, #FFD500 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full pt-32 pb-16 lg:pt-40 lg:pb-24 text-center">
        <div className="flex items-center justify-center gap-3 mb-12 lg:mb-16">
          <span className="h-px w-12 bg-disensa-yellow" aria-hidden />
          <span className="font-disensa-body font-bold text-[10px] tracking-[0.4em] uppercase text-disensa-yellow">
            División · Materiales
          </span>
          <span className="h-px w-12 bg-disensa-yellow" aria-hidden />
        </div>

        <WordmarkDisensa tamano="xl" className="mb-12 lg:mb-16" />

        <p className="text-2xl lg:text-3xl font-disensa-display font-bold text-disensa-white max-w-2xl mx-auto leading-tight mb-4 mt-8 lg:mt-12">
          todo lo que necesitas
          <br />
          <span className="text-disensa-yellow">para construir.</span>
        </p>
        <p className="text-base lg:text-lg text-disensa-white/90 max-w-xl mx-auto mb-10 leading-relaxed">
          Cemento, varilla, herramienta, plomería, eléctrico. Una sola parada,
          precios de mayoreo, entrega a domicilio.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contacto"
            className="inline-flex items-center gap-3 px-8 py-4 bg-disensa-yellow text-disensa-red font-disensa-display font-extrabold text-base rounded-full hover:bg-disensa-yellowDeep transition-colors shadow-lg shadow-disensa-shadow/40"
          >
            Cotizar materiales
            <span aria-hidden>→</span>
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center gap-3 px-8 py-4 bg-disensa-white/10 backdrop-blur-sm border-2 border-disensa-white/30 text-disensa-white font-disensa-display font-bold text-base rounded-full hover:bg-disensa-white/20 transition-colors"
          >
            Ver catálogo
          </a>
        </div>
      </div>
    </section>
  );
}
