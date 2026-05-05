import Link from "next/link";
import { divisiones } from "@/empresas";

export function Footer() {
  const año = new Date().getFullYear();

  return (
    <footer className="relative bg-cv-obsidian text-cv-paper border-t border-cv-paper/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-10">
        {/* Top: brand statement */}
        <div className="grid lg:grid-cols-12 gap-12 pb-16 border-b border-cv-paper/10">
          <div className="lg:col-span-5">
            <div className="font-display text-xs tracking-[0.3em] uppercase text-cv-ember mb-6">
              ● Casa Vázquez
            </div>
            <p className="font-serif text-3xl lg:text-4xl leading-tight tracking-tightest">
              Tres divisiones,
              <br />
              <span className="italic">una sola palabra empeñada.</span>
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-8">
            <ColumnaLinks
              titulo="Navegar"
              items={[
                { label: "Nosotros", href: "#nosotros" },
                { label: "Divisiones", href: "#divisiones" },
                { label: "Proceso", href: "#proceso" },
                { label: "Testimonios", href: "#testimonios" },
                { label: "Blog", href: "#blog" },
                { label: "FAQ", href: "#faq" },
                { label: "Contacto", href: "#contacto" },
              ]}
            />
            <ColumnaLinks
              titulo="Legal"
              items={[
                { label: "Aviso de Privacidad", href: "/aviso-de-privacidad" },
                { label: "Términos y Condiciones", href: "/terminos" },
                { label: "Política de Cookies", href: "/cookies" },
                { label: "Derechos ARCO", href: "/derechos-arco" },
                { label: "Acreditaciones", href: "/acreditaciones" },
              ]}
            />
          </div>
        </div>

        {/* Mid: divisiones */}
        <div className="py-12 border-b border-cv-paper/10">
          <h3 className="font-display text-xs tracking-widest uppercase text-cv-paper/50 mb-8">
            Divisiones
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {divisiones.map((d) => (
              <div key={d.id}>
                <div className="font-serif text-xl mb-2">{d.nombre}</div>
                <div className="text-sm text-cv-paper/50 mb-3">{d.giro}</div>
                <div className="space-y-1 text-sm">
                  <a
                    href={`tel:${d.telefonoFormatoLink}`}
                    className="block text-cv-paper/80 hover:text-cv-ember transition-colors"
                  >
                    📞 {d.telefono}
                  </a>
                  <a
                    href={`mailto:${d.email}`}
                    className="block text-cv-paper/60 hover:text-cv-ember transition-colors"
                  >
                    ✉ {d.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust signals */}
        <div className="py-12 border-b border-cv-paper/10 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="font-display text-[10px] tracking-widest uppercase text-cv-paper/50 mb-3">
              Cumplimiento
            </div>
            <ul className="space-y-2 text-cv-paper/70">
              <li>● LFPDPPP — Ley de Protección de Datos</li>
              <li>● Facturación electrónica CFDI 4.0</li>
              <li>● Opinión positiva SAT, IMSS, INFONAVIT</li>
            </ul>
          </div>
          <div>
            <div className="font-display text-[10px] tracking-widest uppercase text-cv-paper/50 mb-3">
              Pagos aceptados
            </div>
            <ul className="space-y-2 text-cv-paper/70">
              <li>● Transferencia bancaria</li>
              <li>● Cheque y depósito</li>
              <li>● Tarjeta de crédito y débito</li>
            </ul>
          </div>
          <div>
            <div className="font-display text-[10px] tracking-widest uppercase text-cv-paper/50 mb-3">
              Seguridad del sitio
            </div>
            <ul className="space-y-2 text-cv-paper/70">
              <li>● Conexión cifrada HTTPS</li>
              <li>● Datos protegidos en Google Cloud</li>
              <li>● Auditoría continua de seguridad</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-10 flex flex-col md:flex-row justify-between items-start gap-6 text-xs text-cv-paper/50">
          <div>
            <div>© {año} Casa Vázquez. Todos los derechos reservados.</div>
            <div className="mt-1">
              RFC: XXXX-XXXXXX-XXX · Hecho en México 🇲🇽
            </div>
          </div>
          <div className="font-display tracking-widest uppercase">
            Construir bien · No es opcional
          </div>
        </div>
      </div>
    </footer>
  );
}

function ColumnaLinks({
  titulo,
  items,
}: {
  titulo: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="font-display text-xs tracking-widest uppercase text-cv-paper/50 mb-5">
        {titulo}
      </h3>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-sm text-cv-paper/80 hover:text-cv-ember transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
