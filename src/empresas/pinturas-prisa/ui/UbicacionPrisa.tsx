import Link from "next/link";

export function UbicacionPrisa() {
  return (
    <section
      id="ubicacion"
      className="relative bg-prisa-navy text-prisa-white py-24 lg:py-32 overflow-hidden"
    >
      {/* Brush stroke background */}
      <div className="absolute inset-0 prisa-brush-stroke pointer-events-none" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-1 w-12 bg-prisa-yellow rounded-full" aria-hidden />
          <span className="font-prisa-body text-[10px] tracking-[0.5em] uppercase text-prisa-yellow font-semibold">
            Capítulo 05 · Ubicación
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-12">
          <h2 className="lg:col-span-7 font-prisa-display font-extrabold text-4xl lg:text-6xl uppercase leading-[1.05] text-prisa-white">
            Encuéntranos
            <br />
            <span className="text-prisa-yellow">fácilmente.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-xl border border-prisa-white/10 aspect-[4/3] lg:aspect-auto lg:min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3735.5!2d-96.862!3d20.071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMart%C3%ADnez+de+la+Torre%2C+Veracruz!5e0!3m2!1ses!2smx!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 400 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Pinturas Prisa"
              className="w-full h-full"
            />
          </div>

          {/* Contact info */}
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <h3 className="font-prisa-display font-bold text-xl uppercase tracking-tight mb-3 text-prisa-yellow">
                Dirección
              </h3>
              <p className="font-prisa-body text-base text-prisa-white/80 leading-relaxed">
                Martínez de la Torre, Veracruz
                <br />
                México
              </p>
            </div>

            <div>
              <h3 className="font-prisa-display font-bold text-xl uppercase tracking-tight mb-3 text-prisa-yellow">
                Teléfono
              </h3>
              <a
                href="tel:+522321480361"
                className="font-prisa-body text-lg text-prisa-white/90 hover:text-prisa-yellow transition-colors"
              >
                232 148 0361
              </a>
            </div>

            <div>
              <h3 className="font-prisa-display font-bold text-xl uppercase tracking-tight mb-3 text-prisa-yellow">
                Correo
              </h3>
              <a
                href="mailto:cotizaciones@mycasavazquez.com"
                className="font-prisa-body text-lg text-prisa-white/90 hover:text-prisa-yellow transition-colors"
              >
                cotizaciones@mycasavazquez.com
              </a>
            </div>

            <div>
              <h3 className="font-prisa-display font-bold text-xl uppercase tracking-tight mb-3 text-prisa-yellow">
                WhatsApp
              </h3>
              <a
                href="https://wa.me/5212321480361"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 bg-prisa-yellow text-prisa-navy font-prisa-display font-bold text-sm uppercase tracking-widest rounded-full hover:bg-prisa-orange transition-colors"
              >
                Enviar mensaje →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Cross-links to other divisions */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 mt-16 pt-12 border-t border-prisa-white/10">
        <p className="font-prisa-body text-xs tracking-[0.3em] uppercase text-prisa-white/60 mb-6">
          Otras divisiones de Casa Vázquez
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/grupo-heyna"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-prisa-white/10 text-prisa-white text-sm font-prisa-body rounded-lg hover:bg-prisa-yellow hover:text-prisa-navy transition-colors"
          >
            Grupo Heyna — Renta de maquinaria
          </Link>
          <Link
            href="/disensa"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-prisa-white/10 text-prisa-white text-sm font-prisa-body rounded-lg hover:bg-prisa-yellow hover:text-prisa-navy transition-colors"
          >
            Disensa — Ferretería y materiales
          </Link>
        </div>
      </div>

      {/* Color bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1.5 prisa-color-bar" aria-hidden />
    </section>
  );
}
