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
    <section className="relative py-20 lg:py-28 bg-cv-paper text-cv-obsidian overflow-hidden border-y border-cv-obsidian/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-12 bg-cv-ember" aria-hidden />
          <span className="font-display text-[10px] tracking-[0.3em] uppercase text-cv-rust">
            Marcas y colaboradores
          </span>
        </div>
        <h2 className="font-serif font-light text-3xl lg:text-5xl leading-tight tracking-tightest max-w-3xl">
          Trabajamos con quienes <span className="italic">también cumplen.</span>
        </h2>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-cv-paper to-transparent z-10" aria-hidden />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-cv-paper to-transparent z-10" aria-hidden />

        <div className="marquee">
          {marcas.map((marca, i) => (
            <div
              key={`${marca}-${i}`}
              className="flex items-center justify-center px-8 lg:px-12 py-4 shrink-0"
            >
              <span className="font-display text-2xl lg:text-3xl text-cv-obsidian/40 hover:text-cv-obsidian transition-colors whitespace-nowrap tracking-tight">
                {marca}
              </span>
              <span className="ml-8 lg:ml-12 text-cv-ember" aria-hidden>
                ●
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
