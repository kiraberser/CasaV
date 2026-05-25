"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gcv-cream px-6">
      <div className="max-w-lg text-center">
        <p className="font-display text-xs tracking-[0.3em] uppercase text-gcv-green mb-6">
          Error del servidor
        </p>
        <h1 className="font-serif font-light text-5xl lg:text-7xl leading-[1.05] tracking-tightest text-gcv-charcoal mb-6">
          Algo salió
          <br />
          <span className="italic text-gcv-green">mal.</span>
        </h1>
        <p className="text-lg text-gcv-graphite leading-relaxed mb-10">
          Hubo un problema al cargar esta página. Intenta de nuevo o regresa más
          tarde.
        </p>
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-gcv-green text-white font-semibold text-sm rounded-full hover:bg-gcv-greenDeep transition-colors"
        >
          Intentar de nuevo
        </button>
      </div>
    </main>
  );
}
