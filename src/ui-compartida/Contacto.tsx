import { FormularioCotizacion } from "@/cotizaciones/FormularioCotizacion";
import { divisiones } from "@/empresas";

export function Contacto() {
  return (
    <section
      id="contacto"
      className="relative py-24 lg:py-40 bg-gcv-green text-white overflow-hidden"
    >
      {/* Subtle dot grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-12">
          <span className="h-px w-12 bg-white/60" aria-hidden />
          <span className="font-display text-[10px] tracking-[0.3em] uppercase text-white/70">
            Capítulo 08 · Hablemos
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <h2 className="font-serif font-light text-5xl lg:text-7xl leading-[1.05] tracking-tightest mb-8 text-white">
              Solicita tu
              <br />
              <span className="italic text-gcv-greenLight">cotización.</span>
            </h2>

            <p className="text-lg text-white/80 leading-relaxed mb-12">
              Cuéntanos sobre tu proyecto. Te respondemos en menos de 24 horas
              hábiles con una cotización formal y desglosada.
            </p>

            {/* Contactos directos por división */}
            <div className="space-y-6 pt-8 border-t border-white/20">
              <h3 className="font-display text-xs tracking-widest uppercase text-white/60 mb-6">
                ¿Prefieres contacto directo?
              </h3>
              {divisiones.map((d) => (
                <div
                  key={d.id}
                  className="flex items-start justify-between gap-4 pb-6 border-b border-white/15 last:border-0"
                >
                  <div>
                    <div className="font-medium text-white mb-1">
                      {d.nombre}
                    </div>
                    <div className="text-sm text-white/60">{d.giro}</div>
                  </div>
                  <div className="flex flex-col gap-1 text-sm text-right">
                    <a
                      href={`tel:${d.telefonoFormatoLink}`}
                      className="text-white/80 hover:text-white transition-colors"
                    >
                      {d.telefono}
                    </a>
                    <a
                      href={`mailto:${d.email}`}
                      className="text-white/60 hover:text-white transition-colors text-xs"
                    >
                      {d.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl">
              <FormularioCotizacion
                colorTexto="#1A1A1A"
                colorAccento="#1B7A3D"
              />
            </div>
          </div>
        </div>

        {/* Mapa embebido */}
        <div className="mt-20 rounded-3xl overflow-hidden border border-white/20 aspect-[16/7]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3748.0439820511865!2d-97.05692402402578!3d20.048600420719204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85db02ff7b703b27%3A0x6b83537d4fa18cee!2sDisensa%20%7C%20Casa%20V%C3%A1zquez!5e0!3m2!1sen!2smx!4v1778012223489!5m2!1sen!2smx"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            title="Ubicación Casa Vázquez"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
