import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-gcv-cream"
    >
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(27,122,61,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto w-full px-6 lg:px-12 pt-28 pb-16 lg:pt-36 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ── Left column ── */}
          <div>
            {/* Eyebrow */}
            <p className="font-sans font-semibold text-sm text-gcv-charcoal mb-6 animate-fade-in">
              Grupo Comercial Casa Vázquez
            </p>

            {/* Headline */}
            <h1 className="font-serif font-semibold text-gcv-green text-[clamp(2.4rem,5.5vw,4.5rem)] leading-[1.05] tracking-tightest mb-6 max-w-xl animate-fade-up">
              Soluciones integrales para construir y crecer.
            </h1>

            {/* Subhead */}
            <p
              className="text-lg text-gcv-graphite max-w-lg mb-10 leading-relaxed animate-fade-up"
              style={{ animationDelay: "150ms" }}
            >
              Somos un grupo comercial con presencia en{" "}
              <strong className="font-semibold text-gcv-charcoal">
                materiales de construcción, recubrimientos y ejecución de obra
              </strong>{" "}
              en la región de Martínez de la Torre y áreas circundantes. Tres
              marcas una sola visión: impulsar tu proyecto desde los cimientos
              hasta el acabado final.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-wrap gap-4 animate-fade-up"
              style={{ animationDelay: "300ms" }}
            >
              <Link
                href="#nosotros"
                className="group inline-flex items-center gap-3 px-8 py-3.5 bg-gcv-green text-white font-semibold uppercase tracking-[0.12em] text-sm rounded-full hover:bg-gcv-greenDeep transition-all"
              >
                Conócenos
              </Link>
              <Link
                href="#contacto"
                className="inline-flex items-center gap-3 px-8 py-3.5 border-2 border-gcv-charcoal/20 text-gcv-charcoal font-semibold uppercase tracking-[0.12em] text-sm rounded-full hover:border-gcv-green hover:text-gcv-green transition-all"
              >
                Cotizar →
              </Link>
            </div>
          </div>

          {/* ── Right column: pie-chart image ── */}
          <div
            className="flex justify-center lg:justify-end animate-fade-in"
            style={{ animationDelay: "200ms" }}
          >
            <div className="relative w-full max-w-[420px] lg:max-w-[500px]">
              <Image
                src="https://mycasavazquez.com/wp-content/uploads/2026/04/Green-Simple-Budget-Pie-Chart-Graph-1-1024x768.png"
                alt="Tres divisiones de Grupo Casa Vázquez: Heyna, Prisa y Disensa"
                width={1024}
                height={768}
                className="w-full h-auto drop-shadow-xl"
                priority
                unoptimized
              />
            </div>
          </div>
        </div>

        {/* ── Stats bar ── */}
        <div
          className="mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-gcv-line animate-fade-up"
          style={{ animationDelay: "450ms" }}
        >
          <Estadistica numero="3" texto="Divisiones especializadas" />
          <Estadistica numero="500+" texto="Obras atendidas" />
          <Estadistica numero="25" texto="Años de trayectoria" />
          <Estadistica numero="24h" texto="Tiempo de respuesta" />
        </div>
      </div>
    </section>
  );
}

function Estadistica({ numero, texto }: { numero: string; texto: string }) {
  return (
    <div>
      <div className="font-serif text-4xl lg:text-5xl text-gcv-green font-semibold mb-2">
        {numero}
      </div>
      <div className="text-xs lg:text-sm text-gcv-graphite leading-tight">
        {texto}
      </div>
    </div>
  );
}
