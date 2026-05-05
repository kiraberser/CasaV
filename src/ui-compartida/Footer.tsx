import Link from "next/link";

export function Footer() {
  const año = new Date().getFullYear();

  return (
    <footer className="relative bg-gcv-charcoal text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-10">
        {/* Top: brand statement */}
        <div className="grid lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          <div className="lg:col-span-5">
            <div className="font-display text-xs tracking-[0.3em] uppercase text-gcv-green mb-6">
              ● Casa Vázquez
            </div>
            <p className="font-serif text-3xl lg:text-4xl leading-tight tracking-tightest text-white">
              Tres divisiones,
              <br />
              <span className="italic text-gcv-green">una sola palabra empeñada.</span>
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
            <ColumnaLinks
              titulo="Redes sociales"
              items={[
                { label: "Facebook", href: "https://www.facebook.com/mycasavazquez" },
                { label: "Instagram", href: "https://www.instagram.com/mycasavazquez" },
              ]}
            />
            <ColumnaLinks
              titulo="Divisiones de Casa Vázquez"
              items={[
                { label: "Pinturas Prisa", href: "/pinturas-prisa" },
                { label: "Grupo Constructor Heyna", href: "/grupo-heyna" },
                { label: "Disensa", href: "/disensa" },
              ]}
            />
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-10 flex flex-col md:flex-row justify-between items-start gap-6 text-xs text-white/50">
          <div>
            <div>© {año} Casa Vázquez. Todos los derechos reservados.</div>
          </div>
          <div className="font-display tracking-widest uppercase text-gcv-green/70">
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
      <h3 className="font-display text-xs tracking-widest uppercase text-white/50 mb-5">
        {titulo}
      </h3>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-sm text-white/80 hover:text-gcv-green transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
