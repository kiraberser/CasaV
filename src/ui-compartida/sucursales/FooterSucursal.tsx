import Link from "next/link";
import type { Empresa } from "@/empresas";

export function FooterSucursal({ empresa }: { empresa: Empresa }) {
  const marca = empresa.marca;
  const fondo = marca?.colores.fondoSecundario ?? empresa.identidad.fondoSecundario;
  const texto = marca?.colores.texto ?? empresa.identidad.textoSobreFondo;
  const acento = marca?.colores.acento1 ?? empresa.identidad.acento;
  const fontCuerpo = marca?.tipografia.cuerpo ?? "font-sans";
  const anio = new Date().getFullYear();

  return (
    <footer
      className={fontCuerpo}
      style={{ background: fondo, color: texto }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p
              className="text-xs uppercase tracking-[0.3em] opacity-60 mb-4"
              style={{ color: acento }}
            >
              División de Casa Vázquez
            </p>
            <h3 className="text-2xl lg:text-3xl font-semibold mb-4">
              {empresa.nombre}
            </h3>
            <p className="text-sm opacity-70 leading-relaxed max-w-md">
              {empresa.descripcionCorta}
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.25em] opacity-50 mb-4">
              Contacto directo
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`tel:${empresa.telefonoFormatoLink}`}
                  className="hover:opacity-70 transition-opacity"
                >
                  📞 {empresa.telefono}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${empresa.email}`}
                  className="hover:opacity-70 transition-opacity"
                >
                  ✉ {empresa.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${empresa.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-70 transition-opacity"
                >
                  💬 WhatsApp directo
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs uppercase tracking-[0.25em] opacity-50 mb-4">
              Casa Vázquez
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:opacity-70 transition-opacity">
                  ← Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/aviso-de-privacidad"
                  className="hover:opacity-70 transition-opacity"
                >
                  Aviso de privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/terminos"
                  className="hover:opacity-70 transition-opacity"
                >
                  Términos
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row justify-between gap-4 text-xs opacity-50"
          style={{ borderTop: `1px solid ${texto}1A` }}
        >
          <p>
            © {anio} {empresa.nombre} · Todos los derechos reservados.
          </p>
          <p>Parte del grupo Casa Vázquez 🇲🇽</p>
        </div>
      </div>
    </footer>
  );
}
