export function SobrePrisa() {
  return (
    <section
      id="sobre"
      className="relative bg-prisa-navyDeep text-prisa-white py-24 lg:py-32 overflow-hidden"
    >
      <div
        className="absolute top-0 right-0 w-1/3 h-full pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, transparent 0%, rgba(243,146,0,0.15) 50%, rgba(227,6,19,0.15) 100%)",
        }}
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-8">
              <span className="h-px w-12 bg-prisa-yellow" aria-hidden />
              <span className="font-prisa-body text-[10px] tracking-[0.5em] uppercase text-prisa-yellow">
                Capítulo 03 · Sobre Prisa
              </span>
            </div>
            <h2 className="font-prisa-display font-extrabold text-4xl lg:text-6xl uppercase leading-[1.05] mb-8">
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
    <div className="bg-prisa-navy/60 border border-prisa-white/10 rounded-2xl p-6 backdrop-blur-sm">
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
      <h3 className="font-prisa-display font-bold text-lg lg:text-xl uppercase leading-tight tracking-tight mb-3">
        {titulo}
      </h3>
      <p className="font-prisa-body text-sm text-prisa-white/70 leading-relaxed">
        {descripcion}
      </p>
    </div>
  );
}
