import Image from "next/image";

export function EventosSantaCruzHeyna() {
  return (
    <section
      id="eventos"
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex items-center gap-3 mb-12">
          <span className="h-px w-12 bg-heyna-orange" aria-hidden />
          <span className="font-heyna-body text-[10px] tracking-[0.4em] uppercase text-heyna-orange">
            Eventos destacados
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column - Image */}
          <div className="flex justify-center lg:justify-start">
            <Image
              src="/gallery/EventoSantaCruz.webp"
              alt="Celebración de la Santa Cruz - Grupo Heyna"
              width={500}
              height={400}
              className="rounded-2xl shadow-2xl object-cover w-full max-w-md h-auto"
              priority={false}
            />
          </div>

          {/* Right column - Content */}
          <div>
            <h2 className="font-heyna-display font-bold text-3xl lg:text-5xl leading-tight mb-6 text-heyna-charcoal uppercase">
              Celebración Santa Cruz
            </h2>

            <p className="font-heyna-body text-sm lg:text-base leading-relaxed text-heyna-charcoal/70 mb-8">
              <span className="font-bold text-heyna-orange">3 de mayo</span> - Un día de conmemoración, tradición y compromiso con nuestra comunidad.
            </p>

            {/* Main description */}
            <div className="space-y-6 mb-10">
              <div>
                <h3 className="font-heyna-display text-sm uppercase tracking-widest text-heyna-orange mb-3">
                  La Tradición
                </h3>
                <p className="font-heyna-body text-sm leading-relaxed text-heyna-charcoal/70">
                  La celebración de la Santa Cruz tiene su origen en el año 326, cuando Santa Elena halló la cruz en Jerusalén. Esta fecha, conocida como la <strong>Invención de la Santa Cruz</strong>, es ampliamente celebrada en México y otros países latinoamericanos.
                </p>
              </div>

              <div>
                <h3 className="font-heyna-display text-sm uppercase tracking-widest text-heyna-orange mb-3">
                  Significado para Nuestro Sector
                </h3>
                <p className="font-heyna-body text-sm leading-relaxed text-heyna-charcoal/70">
                  En el 3 de mayo también se honra a los trabajadores de la construcción, conocido como el <strong>"Día del Albañil"</strong>. En Grupo Heyna, celebramos a todos nuestros operadores, técnicos y colaboradores que hacen posible cada obra.
                </p>
              </div>

              <div>
                <h3 className="font-heyna-display text-sm uppercase tracking-widest text-heyna-orange mb-3">
                  Ritos y Celebración
                </h3>
                <p className="font-heyna-body text-sm leading-relaxed text-heyna-charcoal/70">
                  Se realizan ritos propiciatorios por las lluvias y las cosechas, y es un momento para reflexionar sobre el trabajo arduo y las bendiciones que recibimos en cada proyecto.
                </p>
              </div>
            </div>

            {/* Autoridades destacadas */}
            <div className="border-t border-heyna-orange/20 pt-8">
              <h3 className="font-heyna-display text-sm uppercase tracking-widest text-heyna-orange mb-6">
                Participantes Destacados
              </h3>
              <div className="space-y-4">
                <div className="bg-heyna-orange/5 p-4 rounded-lg border border-heyna-orange/10">
                  <p className="font-heyna-display font-bold text-sm uppercase text-heyna-charcoal">
                    Modesto Velázquez Toral
                  </p>
                  <p className="font-heyna-body text-xs text-heyna-charcoal/60 uppercase tracking-widest mt-1">
                    Presidente Municipal
                  </p>
                  <p className="font-heyna-body text-sm text-heyna-charcoal/70 mt-2">
                    Representante de las autoridades locales en la conmemoración de este importante día.
                  </p>
                </div>

                <div className="bg-heyna-orange/5 p-4 rounded-lg border border-heyna-orange/10">
                  <p className="font-heyna-display font-bold text-sm uppercase text-heyna-charcoal">
                    Héctor Vázquez Hdz
                  </p>
                  <p className="font-heyna-body text-xs text-heyna-charcoal/60 uppercase tracking-widest mt-1">
                    Jefe de Grupo Heyna
                  </p>
                  <p className="font-heyna-body text-sm text-heyna-charcoal/70 mt-2">
                    Liderando a nuestra empresa en esta celebración de comunidad, trabajo y tradición.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
