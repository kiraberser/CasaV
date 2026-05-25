import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gcv-cream px-6">
      <div className="max-w-lg text-center">
        <p className="font-display text-xs tracking-[0.3em] uppercase text-gcv-green mb-6">
          Error 404
        </p>
        <h1 className="font-serif font-light text-5xl lg:text-7xl leading-[1.05] tracking-tightest text-gcv-charcoal mb-6">
          Página no
          <br />
          <span className="italic text-gcv-green">encontrada.</span>
        </h1>
        <p className="text-lg text-gcv-graphite leading-relaxed mb-10">
          La página que buscas no existe o fue movida. Regresa al inicio para
          encontrar lo que necesitas.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-gcv-green text-white font-semibold text-sm rounded-full hover:bg-gcv-greenDeep transition-colors"
        >
          Volver al inicio
        </Link>
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gcv-graphite">
          <Link
            href="/pinturas-prisa"
            className="hover:text-gcv-green transition-colors"
          >
            Pinturas Prisa
          </Link>
          <Link
            href="/grupo-heyna"
            className="hover:text-gcv-green transition-colors"
          >
            Grupo Heyna
          </Link>
          <Link
            href="/disensa"
            className="hover:text-gcv-green transition-colors"
          >
            Disensa
          </Link>
        </div>
      </div>
    </main>
  );
}
