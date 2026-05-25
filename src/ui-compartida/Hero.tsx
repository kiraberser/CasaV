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

            {/* Google Maps badge */}
            <div
              className="flex items-center gap-2.5 mb-8 animate-fade-up"
              style={{ animationDelay: "250ms" }}
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden>
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg key={s} viewBox="0 0 24 24" className="w-4 h-4" fill={s <= 5 ? "#FBBC04" : "#E0E0E0"}>
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-semibold text-gcv-charcoal">4.8</span>
              <span className="text-sm text-gcv-graphite">· 30+ reseñas en Google Maps</span>
            </div>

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
                src="/logos/Green-Simple-Budget-Pie-Chart-Graph-1-scaled.webp"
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
