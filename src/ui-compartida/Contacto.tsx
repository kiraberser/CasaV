import { FormularioCotizacion } from "@/cotizaciones/FormularioCotizacion";
import { divisiones } from "@/empresas";

export function Contacto() {
  return (
    <section
      id="contacto"
      className="relative py-24 lg:py-40 bg-cv-obsidian text-cv-paper overflow-hidden"
    >
      <div className="absolute inset-0 bg-blueprint opacity-40" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-12">
          <span className="h-px w-12 bg-cv-ember" aria-hidden />
          <span className="font-display text-[10px] tracking-[0.3em] uppercase text-cv-ember">
            Capítulo 08 · Hablemos
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <h2 className="font-serif font-light text-5xl lg:text-7xl leading-[1.05] tracking-tightest mb-8">
              Solicita tu
              <br />
              <span className="italic text-cv-ember">cotización.</span>
            </h2>

            <p className="text-lg text-cv-paper/70 leading-relaxed mb-12">
              Cuéntanos sobre tu proyecto. Te respondemos en menos de 24 horas
              hábiles con una cotización formal y desglosada.
            </p>

            {/* Contactos directos por división */}
            <div className="space-y-6 pt-8 border-t border-cv-paper/10">
              <h3 className="font-display text-xs tracking-widest uppercase text-cv-paper/50 mb-6">
                ¿Prefieres contacto directo?
              </h3>
              {divisiones.map((d) => (
                <div
                  key={d.id}
                  className="flex items-start justify-between gap-4 pb-6 border-b border-cv-paper/10 last:border-0"
                >
                  <div>
                    <div className="font-medium text-cv-paper mb-1">
                      {d.nombre}
                    </div>
                    <div className="text-sm text-cv-paper/50">{d.giro}</div>
                  </div>
                  <div className="flex flex-col gap-1 text-sm text-right">
                    <a
                      href={`tel:${d.telefonoFormatoLink}`}
                      className="text-cv-paper/80 hover:text-cv-ember transition-colors"
                    >
                      {d.telefono}
                    </a>
                    <a
                      href={`mailto:${d.email}`}
                      className="text-cv-paper/50 hover:text-cv-ember transition-colors text-xs"
                    >
                      {d.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-cv-steel/50 backdrop-blur-sm border border-cv-paper/10 rounded-3xl p-8 lg:p-12">
              <FormularioCotizacion />
            </div>
          </div>
        </div>

        {/* Mapa embebido - placeholder, reemplazar con dirección real */}
        <div className="mt-20 rounded-3xl overflow-hidden border border-cv-paper/10 aspect-[16/7]">
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=-97.40%2C19.30%2C-97.34%2C19.36&amp;layer=mapnik"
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
