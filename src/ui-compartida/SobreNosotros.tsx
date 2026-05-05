export function SobreNosotros() {
  return (
    <section
      id="nosotros"
      className="relative py-24 lg:py-40 bg-white text-gcv-charcoal overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-12">
          <span className="h-px w-12 bg-gcv-green" aria-hidden />
          <span className="font-display text-[10px] tracking-[0.3em] uppercase text-gcv-green">
            Capítulo 02 · Nuestra historia
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <h2 className="font-serif font-light text-5xl lg:text-7xl leading-[1.05] tracking-tightest mb-8 text-gcv-charcoal">
              Empezamos con
              <br />
              <span className="italic text-gcv-green">una promesa.</span>
            </h2>

            <p className="font-display text-xs tracking-widest uppercase text-gcv-green">
              — La familia Vázquez
            </p>
          </div>

          <div className="lg:col-span-7 space-y-8 text-lg leading-relaxed text-gcv-graphite">
            <p>
              Hace más de dos décadas, una familia de constructores entendió que en
              este oficio no hay margen para improvisar. Cuando alguien renta una
              máquina, espera que arranque al primer intento. Cuando alguien compra
              pintura, espera que dure. Cuando alguien pide cemento a las 7 de la
              mañana, espera que esté en obra a las 7.
            </p>

            <p>
              <span className="text-gcv-charcoal font-medium">
                Esa es nuestra promesa.
              </span>{" "}
              No es una frase publicitaria, es la razón por la que existimos. Por eso
              construimos tres divisiones especializadas: para que cada cliente
              encuentre exactamente lo que necesita, sin intermediarios y sin pretextos.
            </p>

            <p>
              Hoy somos un grupo comercial que atiende constructoras, dependencias
              de gobierno, contratistas independientes y particulares. Cada cubeta de
              pintura, cada hora de máquina, cada kilo de varilla pasa por la misma
              pregunta interna:{" "}
              <span className="italic text-gcv-charcoal">
                ¿lo entregaríamos a nuestra propia obra?
              </span>{" "}
              Si la respuesta es no, no sale.
            </p>

            <div className="pt-6 border-t border-gcv-line">
              <h3 className="font-serif text-2xl mb-6 text-gcv-charcoal">
                Nuestra forma de trabajar
              </h3>
              <ul className="space-y-3">
                {[
                  "Inspección antes de cada renta o entrega",
                  "Operadores certificados, no improvisados",
                  "Cotización formal en menos de 24 horas",
                  "Soporte técnico durante toda la obra",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-gcv-green shrink-0"
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
