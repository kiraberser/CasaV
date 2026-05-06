import { FormularioCotizacion } from "@/cotizaciones/FormularioCotizacion";
import type { Empresa } from "@/empresas";
import type { DivisionId } from "@/cotizaciones/tipos";

export function ContactoSucursal({ empresa }: { empresa: Empresa }) {
  const marca = empresa.marca;
  const fondo = marca?.colores.fondoSecundario ?? empresa.identidad.fondoSecundario;
  const texto = marca?.colores.texto ?? empresa.identidad.textoSobreFondo;
  const acento = marca?.colores.acento1 ?? empresa.identidad.acento;
  const fontTitulo = marca?.tipografia.titulo ?? "font-serif";
  const fontCuerpo = marca?.tipografia.cuerpo ?? "font-sans";

  return (
    <section
      id="contacto"
      className={`py-24 lg:py-32 ${fontCuerpo}`}
      style={{ background: fondo, color: texto }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p
              className="text-xs uppercase tracking-[0.3em] mb-6"
              style={{ color: acento }}
            >
              Cotización directa
            </p>
            <h2
              className={`text-4xl lg:text-6xl font-bold leading-[1.05] mb-6 ${fontTitulo}`}
            >
              Cuéntanos
              <br />
              <span style={{ color: acento }}>tu proyecto.</span>
            </h2>
            <p className="text-base lg:text-lg opacity-80 leading-relaxed max-w-md mb-10">
              Respondemos en menos de 24 horas hábiles. Sin compromisos, sin
              costos ocultos, sin rodeos.
            </p>

            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] opacity-60 mb-2">
                  Teléfono
                </p>
                <a
                  href={`tel:${empresa.telefonoFormatoLink}`}
                  className="text-xl font-semibold hover:opacity-70 transition-opacity"
                >
                  {empresa.telefono}
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] opacity-60 mb-2">
                  Correo
                </p>
                <a
                  href={`mailto:${empresa.email}`}
                  className="text-base hover:opacity-70 transition-opacity"
                >
                  {empresa.email}
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] opacity-60 mb-2">
                  WhatsApp
                </p>
                <a
                  href={`https://wa.me/${empresa.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base hover:opacity-70 transition-opacity"
                >
                  +{empresa.whatsapp}
                </a>
              </div>
            </div>
          </div>

          <div
            className="lg:col-span-7 rounded-3xl p-8 lg:p-10"
            style={{
              background: `${texto}0D`,
              border: `1px solid ${texto}1A`,
            }}
          >
            <FormularioCotizacion
              divisionInicial={empresa.id as DivisionId}
              origen={`landing-${empresa.id}`}
              colorTexto={texto}
              colorAccento={acento}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
