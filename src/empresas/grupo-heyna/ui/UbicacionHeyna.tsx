import Link from "next/link";

export function UbicacionHeyna() {
  return (
    <section
      id="ubicacion"
      className="relative bg-heyna-slate text-white py-24 lg:py-32 overflow-hidden"
    >
      {/* Blueprint grid */}
      <div className="absolute inset-0 heyna-blueprint pointer-events-none" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-1 w-12 bg-heyna-orange rounded-full" aria-hidden />
          <span className="font-heyna-body text-[10px] tracking-[0.4em] uppercase text-heyna-orange font-semibold">
            Capítulo 04 · Ubicación
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-12">
          <h2 className="lg:col-span-7 font-heyna-display font-bold text-4xl lg:text-6xl uppercase leading-[0.95] tracking-tight text-white">
            Encuéntranos
            <br />
            <span className="text-heyna-orange">en campo.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <div className="rounded-xl overflow-hidden shadow-xl border border-white/10 aspect-[4/3] lg:aspect-auto lg:min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3735.5!2d-96.862!3d20.071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMart%C3%ADnez+de+la+Torre%2C+Veracruz!5e0!3m2!1ses!2smx!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 400 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Grupo Heyna"
              className="w-full h-full"
            />
          </div>

          {/* Contact info */}
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <h3 className="font-heyna-display font-bold text-xl uppercase tracking-tight mb-3 text-heyna-orange">
                Dirección
              </h3>
              <p className="font-heyna-body text-base text-white/80 leading-relaxed">
                Martínez de la Torre, Veracruz
                <br />
                México
              </p>
            </div>

            <div>
              <h3 className="font-heyna-display font-bold text-xl uppercase tracking-tight mb-3 text-heyna-orange">
                Teléfono
              </h3>
              <a
                href="tel:+522321042956"
                className="font-heyna-body text-lg text-white/90 hover:text-heyna-orange transition-colors"
              >
                232 104 2956
              </a>
            </div>

            <div>
              <h3 className="font-heyna-display font-bold text-xl uppercase tracking-tight mb-3 text-heyna-orange">
                Correo
              </h3>
              <a
                href="mailto:gch@mycasavazquez.com"
                className="font-heyna-body text-lg text-white/90 hover:text-heyna-orange transition-colors"
              >
                gch@mycasavazquez.com
              </a>
            </div>

            <div>
              <h3 className="font-heyna-display font-bold text-xl uppercase tracking-tight mb-3 text-heyna-orange">
                WhatsApp
              </h3>
              <a
                href="https://wa.me/5212321042956"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 bg-heyna-orange text-white font-heyna-display font-bold text-sm uppercase tracking-widest rounded-lg hover:bg-heyna-orange-dark transition-colors shadow-lg shadow-heyna-orange/25"
              >
                Enviar mensaje →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Cross-links to other divisions */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 mt-16 pt-12 border-t border-white/10">
        <p className="font-heyna-body text-xs tracking-[0.3em] uppercase text-heyna-gray mb-6">
          Otras divisiones de Casa Vázquez
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/pinturas-prisa"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 text-white text-sm font-heyna-body rounded-lg hover:bg-heyna-orange transition-colors"
          >
            Pinturas Prisa — Pinturas e impermeabilizantes
          </Link>
          <Link
            href="/disensa"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 text-white text-sm font-heyna-body rounded-lg hover:bg-heyna-orange transition-colors"
          >
            Disensa — Ferretería y materiales
          </Link>
        </div>
      </div>

      {/* Road divider at bottom */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden>
        <div className="h-3 bg-gray-600" />
        <div className="h-1 bg-gray-500 overflow-hidden">
          <div className="heyna-road-dashes h-full w-[200%] flex-shrink-0" />
        </div>
        <div className="h-3 bg-gray-600" />
      </div>
    </section>
  );
}
