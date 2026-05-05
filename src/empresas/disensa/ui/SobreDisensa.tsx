export function SobreDisensa() {
  return (
    <section
      id="sobre"
      className="bg-disensa-white text-disensa-red py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-disensa-red" aria-hidden />
              <span className="font-disensa-body font-bold text-[10px] tracking-[0.4em] uppercase">
                Capítulo 03 · Sobre Disensa
              </span>
            </div>
            <h2 className="font-disensa-display font-black text-4xl lg:text-6xl leading-[1.05] mb-6">
              tu maestro de obra
              <br />
              <span className="text-disensa-yellowDeep">de confianza.</span>
            </h2>
            <p className="font-disensa-body text-base lg:text-lg leading-relaxed mb-6 opacity-80">
              Disensa es la red de ferreterías y materiales para construcción de{" "}
              <strong className="font-bold">Holcim</strong>. En Casa Vázquez la
              traemos a la región para que el contratista, el albañil y el
              autoconstructor encuentren todo en un mismo lugar.
            </p>
            <p className="font-disensa-body text-base leading-relaxed opacity-70">
              Catálogo amplio, precios de mayoreo para obra, atención técnica y
              entrega a domicilio. Lo que necesitas, cuando lo necesitas.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4 lg:gap-6">
            <Tarjeta numero="500+" label="Productos en catálogo" color="bg-disensa-red text-disensa-white" />
            <Tarjeta numero="24h" label="Tiempo de entrega" color="bg-disensa-yellow text-disensa-red" />
            <Tarjeta
              numero="100%"
              label="Calidad respaldada Holcim"
              color="bg-disensa-yellow text-disensa-red"
            />
            <Tarjeta numero="0" label="Pedidos sin atender" color="bg-disensa-red text-disensa-white" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Tarjeta({
  numero,
  label,
  color,
}: {
  numero: string;
  label: string;
  color: string;
}) {
  return (
    <div className={`rounded-3xl p-6 lg:p-8 ${color}`}>
      <div className="font-disensa-display font-black text-4xl lg:text-5xl leading-none mb-2">
        {numero}
      </div>
      <div className="font-disensa-body text-xs lg:text-sm tracking-wide opacity-90">
        {label}
      </div>
    </div>
  );
}
