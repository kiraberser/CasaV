import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aviso de Privacidad",
  description:
    "Aviso de privacidad de Casa Vázquez. Conoce cómo protegemos y tratamos tus datos personales conforme a la LFPDPPP.",
  robots: { index: true, follow: true },
};

export default function AvisoDePrivacidad() {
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
              Aviso de Privacidad
            </li>
          </ol>
        </nav>

        <h1 className="font-serif font-light text-4xl lg:text-6xl leading-[1.05] tracking-tightest mb-12 text-gcv-charcoal">
          Aviso de{" "}
          <span className="italic text-gcv-green">Privacidad</span>
        </h1>

        <div className="prose prose-lg max-w-none text-gcv-graphite space-y-6">
          <p>
            <strong>Casa Vázquez</strong>, con domicilio en Martínez de la
            Torre, Veracruz, México, es responsable del tratamiento de los datos
            personales que nos proporcione, los cuales serán protegidos conforme
            a lo dispuesto por la Ley Federal de Protección de Datos Personales
            en Posesión de los Particulares (LFPDPPP) y demás normatividad
            aplicable.
          </p>

          <h2 className="font-serif text-2xl text-gcv-charcoal mt-10">
            Datos personales que recabamos
          </h2>
          <p>
            Para las finalidades señaladas, podemos recabar los siguientes datos
            personales: nombre completo, teléfono, correo electrónico, dirección
            de entrega, razón social y RFC (en caso de facturación).
          </p>

          <h2 className="font-serif text-2xl text-gcv-charcoal mt-10">
            Finalidades del tratamiento
          </h2>
          <p>Sus datos personales serán utilizados para:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Atender solicitudes de cotización y seguimiento de pedidos.</li>
            <li>Emisión de facturas y comprobantes fiscales (CFDI).</li>
            <li>Coordinación de entregas de materiales y maquinaria.</li>
            <li>Comunicación de promociones y novedades (con su consentimiento).</li>
          </ul>

          <h2 className="font-serif text-2xl text-gcv-charcoal mt-10">
            Derechos ARCO
          </h2>
          <p>
            Usted tiene derecho a Acceder, Rectificar, Cancelar u Oponerse al
            tratamiento de sus datos personales (derechos ARCO). Para ejercer
            estos derechos, envíe su solicitud a{" "}
            <a
              href="mailto:contacto@mycasavazquez.com"
              className="text-gcv-green hover:underline"
            >
              contacto@mycasavazquez.com
            </a>
            .
          </p>

          <h2 className="font-serif text-2xl text-gcv-charcoal mt-10">
            Cambios al aviso de privacidad
          </h2>
          <p>
            Nos reservamos el derecho de efectuar modificaciones al presente
            aviso de privacidad. Cualquier cambio será publicado en esta misma
            página.
          </p>

          <p className="text-sm text-gcv-graphite/70 mt-12">
            Última actualización: mayo 2026.
          </p>
        </div>
      </div>
    </main>
  );
}
