const marcasFabricantes = [
  "Caterpillar",
  "Komatsu",
  "JCB",
  "Bobcat",
  "Volvo CE",
  "John Deere",
  "Comex",
  "Sherwin-Williams",
  "Truper",
  "DeWalt",
  "Makita",
  "Cemex",
];

export function Marcas() {
  // Duplicamos para el efecto marquee infinito
  const marcas = [...marcasFabricantes, ...marcasFabricantes];

  return (
    <section className="relative py-20 lg:py-28 bg-gcv-greenLight text-gcv-charcoal overflow-hidden border-y border-gcv-green/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-12 bg-gcv-green" aria-hidden />
          <span className="font-display text-[10px] tracking-[0.3em] uppercase text-gcv-green">
            Marcas y colaboradores
          </span>
        </div>
        <h2 className="font-serif font-light text-3xl lg:text-5xl leading-tight tracking-tightest max-w-3xl text-gcv-charcoal">
          Trabajamos con quienes{" "}
          <span className="italic text-gcv-green">también cumplen.</span>
        </h2>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-gcv-greenLight to-transparent z-10" aria-hidden />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-gcv-greenLight to-transparent z-10" aria-hidden />

        <div className="marquee">
          {marcas.map((marca, i) => (
            <div
              key={`${marca}-${i}`}
              className="flex items-center justify-center px-8 lg:px-12 py-4 shrink-0"
            >
              <span className="font-display text-2xl lg:text-3xl text-gcv-charcoal/40 hover:text-gcv-green transition-colors whitespace-nowrap tracking-tight">
                {marca}
              </span>
              <span className="ml-8 lg:ml-12 text-gcv-green" aria-hidden>
                ●
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
