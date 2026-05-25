import Link from "next/link";

export function UbicacionDisensa() {
  return (
    <section
      id="ubicacion"
      className="relative bg-disensa-red text-disensa-white py-24 lg:py-32 overflow-hidden"
    >
      {/* Brick pattern */}
      <div className="absolute inset-0 disensa-brick-pattern pointer-events-none" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-1 w-12 bg-disensa-yellow rounded-full" aria-hidden />
          <span className="font-disensa-body font-bold text-[10px] tracking-[0.4em] uppercase text-disensa-yellow">
            Capítulo 05 · Ubicación
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-12">
          <h2 className="lg:col-span-7 font-disensa-display font-black text-4xl lg:text-6xl leading-[1.05] text-disensa-white">
            visítanos
            <br />
            <span className="text-disensa-yellow">en tienda.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-xl border border-disensa-white/10 aspect-[4/3] lg:aspect-auto lg:min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3735.5!2d-96.862!3d20.071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMart%C3%ADnez+de+la+Torre%2C+Veracruz!5e0!3m2!1ses!2smx!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 400 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Disensa"
              className="w-full h-full"
            />
          </div>

          {/* Contact info */}
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <h3 className="font-disensa-display font-bold text-xl tracking-tight mb-3 text-disensa-yellow">
                Dirección
              </h3>
              <p className="font-disensa-body text-base text-disensa-white/80 leading-relaxed">
                Martínez de la Torre, Veracruz
                <br />
                México
              </p>
            </div>

            <div>
              <h3 className="font-disensa-display font-bold text-xl tracking-tight mb-3 text-disensa-yellow">
                Teléfono
              </h3>
              <a
                href="tel:+522321440137"
                className="font-disensa-body text-lg text-disensa-white/90 hover:text-disensa-yellow transition-colors"
              >
                232 144 0137
              </a>
            </div>

            <div>
              <h3 className="font-disensa-display font-bold text-xl tracking-tight mb-3 text-disensa-yellow">
                Correo
              </h3>
              <a
                href="mailto:cotizaciones@mycasavazquez.com"
                className="font-disensa-body text-lg text-disensa-white/90 hover:text-disensa-yellow transition-colors"
              >
                cotizaciones@mycasavazquez.com
              </a>
            </div>

            <div>
              <h3 className="font-disensa-display font-bold text-xl tracking-tight mb-3 text-disensa-yellow">
                WhatsApp
              </h3>
              <a
                href="https://wa.me/5212321440137"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 bg-disensa-yellow text-disensa-red font-disensa-display font-extrabold text-sm uppercase tracking-widest rounded-lg hover:bg-disensa-yellowDeep transition-colors"
              >
                Enviar mensaje →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Cross-links to other divisions */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 mt-16 pt-12 border-t border-disensa-white/10">
        <p className="font-disensa-body text-xs tracking-[0.3em] uppercase text-disensa-white/60 mb-6">
          Otras divisiones de Casa Vázquez
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/pinturas-prisa"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-disensa-white/10 text-disensa-white text-sm font-disensa-body rounded-lg hover:bg-disensa-yellow hover:text-disensa-red transition-colors"
          >
            Pinturas Prisa — Pinturas e impermeabilizantes
          </Link>
          <Link
            href="/grupo-heyna"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-disensa-white/10 text-disensa-white text-sm font-disensa-body rounded-lg hover:bg-disensa-yellow hover:text-disensa-red transition-colors"
          >
            Grupo Heyna — Renta de maquinaria
          </Link>
        </div>
      </div>

      {/* Yellow bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden>
        <div className="h-2 bg-disensa-yellow" />
        <div className="h-1 bg-disensa-yellowDeep" />
      </div>
    </section>
  );
}
