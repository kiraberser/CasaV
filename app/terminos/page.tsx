import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description:
    "Términos y condiciones de uso del sitio web de Casa Vázquez. Condiciones de venta, entrega y garantía de productos y servicios.",
  robots: { index: true, follow: true },
};

export default function Terminos() {
  return (
    <main className="min-h-screen bg-gcv-cream text-gcv-charcoal">
      <div className="max-w-3xl mx-auto px-6 lg:px-12 py-24 lg:py-40">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-sm text-gcv-graphite">
            <li>
              <Link href="/" className="hover:text-gcv-green transition-colors">
                Inicio
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-gcv-charcoal font-medium">
              Términos y Condiciones
            </li>
          </ol>
        </nav>

        <h1 className="font-serif font-light text-4xl lg:text-6xl leading-[1.05] tracking-tightest mb-12 text-gcv-charcoal">
          Términos y{" "}
          <span className="italic text-gcv-green">Condiciones</span>
        </h1>

        <div className="prose prose-lg max-w-none text-gcv-graphite space-y-6">
          <p>
            Al utilizar el sitio web de <strong>Casa Vázquez</strong>{" "}
            (mycasavazquez.com) usted acepta los siguientes términos y
            condiciones. Le recomendamos leerlos detenidamente.
          </p>

          <h2 className="font-serif text-2xl text-gcv-charcoal mt-10">
            Uso del sitio
          </h2>
          <p>
            Este sitio tiene como finalidad informar sobre los productos y
            servicios de las divisiones de Casa Vázquez: Pinturas Prisa, Grupo
            Constructor Heyna y Disensa. El contenido es de carácter informativo
            y las cotizaciones están sujetas a confirmación.
          </p>

          <h2 className="font-serif text-2xl text-gcv-charcoal mt-10">
            Cotizaciones y precios
          </h2>
          <p>
            Los precios publicados o cotizados son informativos y pueden variar
            sin previo aviso. Una cotización formal tiene vigencia de 7 días
            naturales a partir de su emisión, salvo que se indique lo contrario.
          </p>

          <h2 className="font-serif text-2xl text-gcv-charcoal mt-10">
            Entregas
          </h2>
          <p>
            Los tiempos de entrega son estimados y dependen de la disponibilidad
            de inventario y la ubicación del destino. La cobertura principal es
            Martínez de la Torre y municipios aledaños en la zona norte de
            Veracruz.
          </p>

          <h2 className="font-serif text-2xl text-gcv-charcoal mt-10">
            Propiedad intelectual
          </h2>
          <p>
            Todos los contenidos del sitio (textos, imágenes, logotipos y
            diseño) son propiedad de Casa Vázquez o se usan con autorización de
            sus respectivos titulares. Queda prohibida su reproducción sin
            consentimiento previo por escrito.
          </p>

          <h2 className="font-serif text-2xl text-gcv-charcoal mt-10">
            Limitación de responsabilidad
          </h2>
          <p>
            Casa Vázquez no se responsabiliza por daños derivados del uso de la
            información de este sitio. Los rendimientos de los productos
            dependen de las condiciones de aplicación y uso.
          </p>

          <h2 className="font-serif text-2xl text-gcv-charcoal mt-10">
            Contacto
          </h2>
          <p>
            Para cualquier duda sobre estos términos, contáctenos en{" "}
            <a
              href="mailto:contacto@mycasavazquez.com"
              className="text-gcv-green hover:underline"
            >
              contacto@mycasavazquez.com
            </a>{" "}
            o al teléfono{" "}
            <a
              href="tel:+522321480361"
              className="text-gcv-green hover:underline"
            >
              232 148 0361
            </a>
            .
          </p>

          <p className="text-sm text-gcv-graphite/70 mt-12">
            Última actualización: mayo 2026.
          </p>
        </div>
      </div>
    </main>
  );
}
