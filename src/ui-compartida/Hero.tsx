import Link from "next/link";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-cv-obsidian noise"
    >
      {/* Blueprint grid background */}
      <div className="absolute inset-0 bg-blueprint opacity-60" aria-hidden />

      {/* Ember accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cv-ember to-transparent"
        aria-hidden
      />

      {/* Decorative number */}
      <div
        className="absolute right-6 lg:right-12 top-32 lg:top-40 font-display text-[120px] lg:text-[200px] leading-none text-cv-paper/[0.03] select-none pointer-events-none"
        aria-hidden
      >
        01
      </div>

      <div className="relative max-w-7xl mx-auto w-full px-6 lg:px-12 pb-16 lg:pb-24 pt-40">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-8 animate-fade-in">
          <span className="h-px w-12 bg-cv-ember" aria-hidden />
          <span className="font-display text-[10px] tracking-[0.3em] uppercase text-cv-ember">
            Grupo Industrial · Desde {new Date().getFullYear() - 25}
          </span>
        </div>

        {/* Headline editorial */}
        <h1 className="font-serif font-light text-cv-paper text-[clamp(2.5rem,8vw,7rem)] leading-[0.95] tracking-tightest mb-8 max-w-5xl animate-fade-up">
          Construir bien
          <br />
          <span className="italic font-normal text-cv-ember">no es opcional.</span>
          <br />
          Es lo único.
        </h1>

        {/* Subhead */}
        <p
          className="text-lg lg:text-xl text-cv-paper/70 max-w-2xl mb-12 leading-relaxed animate-fade-up"
          style={{ animationDelay: "150ms" }}
        >
          Tres divisiones especializadas que cubren toda la cadena de la construcción:{" "}
          <span className="text-cv-paper">pinturas</span>,{" "}
          <span className="text-cv-paper">maquinaria</span> y{" "}
          <span className="text-cv-paper">ferretería</span>. Una sola palabra empeñada.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-wrap gap-4 animate-fade-up"
          style={{ animationDelay: "300ms" }}
        >
          <Link
            href="#contacto"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-cv-ember text-cv-obsidian font-semibold rounded-full hover:bg-cv-paper transition-all"
          >
            Solicitar cotización
            <span className="transition-transform group-hover:translate-x-1" aria-hidden>
              →
            </span>
          </Link>
          <Link
            href="#divisiones"
            className="inline-flex items-center gap-3 px-8 py-4 border border-cv-paper/20 text-cv-paper rounded-full hover:bg-cv-paper/5 transition-all"
          >
            Conocer divisiones
          </Link>
        </div>

        {/* Bottom meta line */}
        <div
          className="mt-20 lg:mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-cv-paper/10 animate-fade-up"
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
      <div className="font-serif text-4xl lg:text-5xl text-cv-paper font-light mb-2">
        {numero}
      </div>
      <div className="text-xs lg:text-sm text-cv-paper/50 leading-tight">
        {texto}
      </div>
    </div>
  );
}
