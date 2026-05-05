import { grupoHeyna } from "@/empresas";

export function ServiciosHeyna() {
  return (
    <section
      id="servicios"
      className="bg-heyna-black text-heyna-white py-24 lg:py-32 border-t border-heyna-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-12 lg:mb-16">
          <span className="h-px w-12 bg-heyna-white" aria-hidden />
          <span className="font-heyna-body text-[10px] tracking-[0.4em] uppercase opacity-70">
            Capítulo 02 · Flota y servicios
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-16 lg:mb-20">
          <h2 className="lg:col-span-7 font-heyna-display font-bold text-4xl lg:text-6xl uppercase leading-[0.95] tracking-tight">
            Equipo verificado.
            <br />
            <span className="opacity-50">Sin sorpresas en obra.</span>
          </h2>
          <p className="lg:col-span-5 lg:col-start-8 font-heyna-body font-light text-base lg:text-lg leading-relaxed opacity-70 self-end">
            Cada máquina pasa por revisión antes de salir. Cada operador tiene
            certificación vigente. Cada cotización trae fechas reales de
            disponibilidad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-heyna-white/10 border border-heyna-white/10">
          {grupoHeyna.servicios.map((servicio, idx) => (
            <FichaServicio
              key={servicio}
              numero={String(idx + 1).padStart(2, "0")}
              titulo={servicio}
            />
          ))}
          <FichaServicio numero="06" titulo="Logística y traslado" extra />
        </div>
      </div>
    </section>
  );
}

function FichaServicio({
  numero,
  titulo,
  extra = false,
}: {
  numero: string;
  titulo: string;
  extra?: boolean;
}) {
  return (
    <div
      className={`relative bg-heyna-black p-8 lg:p-10 min-h-[220px] lg:min-h-[260px] flex flex-col justify-between transition-colors hover:bg-heyna-smoke ${
        extra ? "opacity-50" : ""
      }`}
    >
      <div className="font-heyna-display font-bold text-5xl lg:text-7xl leading-none opacity-20">
        {numero}
      </div>
      <div>
        <div className="h-px w-8 bg-heyna-white mb-4" aria-hidden />
        <h3 className="font-heyna-display font-bold text-xl lg:text-2xl uppercase leading-tight tracking-tight">
          {titulo}
        </h3>
      </div>
    </div>
  );
}
