export function SobreDisensa() {
  return (
    <section
      id="sobre"
      className="relative bg-disensa-white text-disensa-red py-24 lg:py-32 overflow-hidden"
    >
      {/* Block grid background */}
      <div className="absolute inset-0 disensa-block-grid pointer-events-none" aria-hidden />

      {/* Floating hard hat decoration */}
      <div
        className="absolute top-20 right-10 lg:right-20 opacity-[0.05] animate-float-gentle pointer-events-none"
        aria-hidden
      >
        <svg viewBox="0 0 100 80" fill="currentColor" className="w-16 h-14 lg:w-24 lg:h-20 text-disensa-red">
          <ellipse cx="50" cy="60" rx="45" ry="12" />
          <path d="M15 60 C15 30, 30 10, 50 10 C70 10, 85 30, 85 60" />
          <rect x="10" y="55" width="80" height="10" rx="3" />
        </svg>
      </div>

      {/* Floating brick decoration */}
      <div
        className="absolute bottom-24 left-6 lg:left-16 opacity-[0.04] animate-float-slow pointer-events-none"
        aria-hidden
      >
        <svg viewBox="0 0 100 50" fill="currentColor" className="w-20 h-10 lg:w-28 lg:h-14 text-disensa-red">
          <rect x="5" y="5" width="90" height="40" rx="3" />
          <line x1="50" y1="5" x2="50" y2="45" stroke="white" strokeWidth="2" opacity="0.3" />
          <line x1="5" y1="25" x2="95" y2="25" stroke="white" strokeWidth="2" opacity="0.3" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-8">
              <span className="h-1 w-12 bg-disensa-red rounded-full" aria-hidden />
              <span className="font-disensa-body font-bold text-[10px] tracking-[0.4em] uppercase text-disensa-red">
                Capítulo 03 · Sobre Disensa
              </span>
            </div>
            <h2 className="font-disensa-display font-black text-4xl lg:text-6xl leading-[1.05] mb-6 text-disensa-red">
              tu maestro de obra
              <br />
              <span className="text-disensa-yellowDeep">de confianza.</span>
            </h2>
            <p className="font-disensa-body text-base lg:text-lg leading-relaxed mb-6 text-disensa-red/80">
              Disensa es la red de ferreterías y materiales para construcción de{" "}
              <strong className="font-bold">Holcim</strong>. En Casa Vázquez la
              traemos a la región para que el contratista, el albañil y el
              autoconstructor encuentren todo en un mismo lugar.
            </p>
            <p className="font-disensa-body text-base leading-relaxed text-disensa-red/70">
              Catálogo amplio, precios de mayoreo para obra, atención técnica y
              entrega a domicilio. Lo que necesitas, cuando lo necesitas.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 lg:gap-6">
              <Tarjeta numero="500+" label="Productos en catálogo" variante="rojo" />
              <Tarjeta numero="24h" label="Tiempo de entrega" variante="amarillo" />
              <Tarjeta numero="100%" label="Calidad respaldada Holcim" variante="amarillo" />
              <Tarjeta numero="0" label="Pedidos sin atender" variante="rojo" />
            </div>

            {/* Key points */}
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-4 pt-6 border-t border-disensa-red/10">
              <Punto titulo="Stock garantizado" descripcion="Material siempre disponible en almacén." />
              <Punto titulo="Precios de mayoreo" descripcion="Descuentos para obra y contratistas." />
              <Punto titulo="Entrega a domicilio" descripcion="Logística propia para tu comodidad." />
              <Punto titulo="Asesoría técnica" descripcion="Te ayudamos a elegir el material correcto." />
            </ul>
          </div>
        </div>
      </div>

      {/* Yellow bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-disensa-yellow" aria-hidden />
    </section>
  );
}

function Tarjeta({
  numero,
  label,
  variante,
}: {
  numero: string;
  label: string;
  variante: "rojo" | "amarillo";
}) {
  const esRojo = variante === "rojo";
  return (
    <div
      className={`rounded-2xl p-6 lg:p-8 ${
        esRojo
          ? "bg-disensa-red text-disensa-white"
          : "bg-disensa-yellow text-disensa-red"
      }`}
    >
      <div className="font-disensa-display font-black text-4xl lg:text-5xl leading-none mb-2">
        {numero}
      </div>
      <div className="font-disensa-body font-bold text-xs lg:text-sm tracking-wide opacity-90">
        {label}
      </div>
    </div>
  );
}

function Punto({
  titulo,
  descripcion,
}: {
  titulo: string;
  descripcion: string;
}) {
  return (
    <li className="flex gap-3">
      <div className="flex-shrink-0 mt-1">
        <div className="w-5 h-5 rounded-full bg-disensa-yellow flex items-center justify-center">
          <svg viewBox="0 0 16 16" fill="#E63946" className="w-3 h-3">
            <path d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 111.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z" />
          </svg>
        </div>
      </div>
      <div>
        <h3 className="font-disensa-display font-bold text-sm leading-tight text-disensa-red mb-0.5">
          {titulo}
        </h3>
        <p className="text-xs text-disensa-red/60 leading-relaxed">{descripcion}</p>
      </div>
    </li>
  );
}
