export function SobrePrisa() {
  return (
    <section
      id="sobre"
      className="relative bg-prisa-navyDeep text-prisa-white py-24 lg:py-32 overflow-hidden"
    >
      {/* Brush stroke overlay */}
      <div className="absolute inset-0 prisa-brush-stroke pointer-events-none" aria-hidden />

      {/* Gradient color wash */}
      <div
        className="absolute top-0 right-0 w-1/3 h-full pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, transparent 0%, rgba(243,146,0,0.12) 50%, rgba(227,6,19,0.12) 100%)",
        }}
        aria-hidden
      />

      {/* Floating paint bucket decoration */}
      <div
        className="absolute top-20 right-10 lg:right-20 opacity-[0.05] animate-float-gentle pointer-events-none"
        aria-hidden
      >
        <svg viewBox="0 0 80 100" fill="currentColor" className="w-16 h-20 lg:w-24 lg:h-28 text-prisa-yellow">
          <rect x="10" y="25" width="60" height="55" rx="4" />
          <path d="M5 25 h70 a3 3 0 0 0 3-3 v-4 a3 3 0 0 0-3-3 H5 a3 3 0 0 0-3 3 v4 a3 3 0 0 0 3 3z" />
          <path d="M35 5 C35 5, 25 5, 25 15 L25 18 H55 L55 15 C55 5, 45 5, 35 5z" fill="none" stroke="currentColor" strokeWidth="3" />
          <rect x="20" y="40" width="40" height="8" rx="2" opacity="0.3" />
          <rect x="20" y="55" width="40" height="8" rx="2" opacity="0.2" />
        </svg>
      </div>

      {/* Floating paint roller decoration */}
      <div
        className="absolute bottom-24 left-6 lg:left-16 opacity-[0.04] animate-float-slow pointer-events-none"
        aria-hidden
      >
        <svg viewBox="0 0 100 80" fill="currentColor" className="w-20 h-16 lg:w-28 lg:h-22 text-prisa-white">
          <rect x="10" y="10" width="80" height="25" rx="12" />
          <rect x="45" y="35" width="10" height="20" rx="2" />
          <rect x="42" y="50" width="16" height="30" rx="4" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-8">
              <span className="h-1 w-12 bg-prisa-yellow rounded-full" aria-hidden />
              <span className="font-prisa-body text-[10px] tracking-[0.5em] uppercase text-prisa-yellow font-semibold">
                Capítulo 03 · Sobre Prisa
              </span>
            </div>
            <h2 className="font-prisa-display font-extrabold text-4xl lg:text-6xl uppercase leading-[1.05] mb-8 text-prisa-white">
              Pintura
              <br />
              <span className="text-prisa-yellow">con respaldo.</span>
            </h2>
            <p className="font-prisa-body text-base lg:text-lg text-prisa-white/80 leading-relaxed">
              Llevamos décadas trabajando con pintores profesionales,
              constructoras y propietarios. Conocemos los climas, los sustratos y
              los presupuestos reales de la región.
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6 lg:gap-8 self-end">
            <Beneficio
              numero="01"
              titulo="Acabados duraderos"
              descripcion="Garantía respaldada en cada cubeta. No vendemos lo que no usaríamos en nuestra propia obra."
              color="#E30613"
            />
            <Beneficio
              numero="02"
              titulo="Asesoría técnica"
              descripcion="Acompañamos al pintor o al maestro de obra desde la elección del producto hasta la aplicación."
              color="#F25C3D"
            />
            <Beneficio
              numero="03"
              titulo="Entrega a obra"
              descripcion="Coordinación de entregas según avance, sin paro de cuadrillas por falta de material."
              color="#F39200"
            />
            <Beneficio
              numero="04"
              titulo="Catálogo completo"
              descripcion="Vinílicas, esmaltes, impermeabilizantes, texturizados y acabados decorativos."
              color="#FFB81C"
            />
          </div>
        </div>
      </div>

      {/* Color bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 prisa-color-bar" aria-hidden />
    </section>
  );
}

function Beneficio({
  numero,
  titulo,
  descripcion,
  color,
}: {
  numero: string;
  titulo: string;
  descripcion: string;
  color: string;
}) {
  return (
    <div className="group bg-prisa-navy/60 border border-prisa-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-prisa-yellow/30 transition-all duration-300 overflow-hidden relative">
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-3 h-3 rounded-full"
          style={{ background: color }}
          aria-hidden
        />
        <span className="font-prisa-display font-bold text-xs tracking-[0.4em] uppercase opacity-70">
          {numero}
        </span>
      </div>
      <h3 className="font-prisa-display font-bold text-lg lg:text-xl uppercase leading-tight tracking-tight mb-3 text-prisa-white">
        {titulo}
      </h3>
      <p className="font-prisa-body text-sm text-prisa-white/70 leading-relaxed">
        {descripcion}
      </p>

      {/* Paint accent strip on hover */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"
        style={{ background: color }}
        aria-hidden
      />
    </div>
  );
}
