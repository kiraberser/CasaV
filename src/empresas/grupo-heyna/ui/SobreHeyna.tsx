export function SobreHeyna() {
  return (
    <section
      id="sobre"
      className="bg-heyna-smoke text-heyna-white py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-8">
              <span className="h-px w-12 bg-heyna-white" aria-hidden />
              <span className="font-heyna-body text-[10px] tracking-[0.4em] uppercase opacity-70">
                Capítulo 03 · Sobre Heyna
              </span>
            </div>
            <h2 className="font-heyna-display font-bold text-4xl lg:text-6xl uppercase leading-[0.95] tracking-tight">
              Industria pesada.
              <br />
              <span className="opacity-50">Promesas livianas.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6 font-heyna-body font-light text-base lg:text-lg leading-relaxed opacity-80">
            <p>
              Grupo Constructor Heyna nació para resolver un problema concreto: en
              obra, la maquinaria que no llega a tiempo o que llega descompuesta
              cuesta más que la maquinaria misma. Cuesta días, cuesta cuadrillas
              detenidas, cuesta penalizaciones contractuales.
            </p>
            <p>
              Nuestra flota se mantiene bajo un protocolo de revisión documentado.
              Nuestros operadores son certificados con revalidación anual.
              Nuestras cotizaciones son por escrito, con fechas de entrega reales
              y disponibilidad verificada en planta.
            </p>

            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4 pt-8 mt-8 border-t border-heyna-white/20">
              <Punto titulo="Revisión documentada" descripcion="Cada equipo con bitácora de mantenimiento al día." />
              <Punto titulo="Operadores certificados" descripcion="Capacitación STPS vigente, sin excepciones." />
              <Punto titulo="Cobertura regional" descripcion="Veracruz, Puebla y Estado de México con base propia." />
              <Punto titulo="Respuesta 24h" descripcion="Cotización formal en menos de un día hábil." />
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Punto({ titulo, descripcion }: { titulo: string; descripcion: string }) {
  return (
    <li>
      <h3 className="font-heyna-display font-bold text-sm uppercase tracking-[0.15em] mb-1">
        {titulo}
      </h3>
      <p className="text-sm opacity-70 leading-relaxed">{descripcion}</p>
    </li>
  );
}
