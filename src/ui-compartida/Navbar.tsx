"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";

const enlaces = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#divisiones", label: "Divisiones" },
  { href: "#proceso", label: "Proceso" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#blog", label: "Blog" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "backdrop-blur-md bg-cv-obsidian/80 border-b border-cv-paper/10"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        <Link
          href="#inicio"
          className="font-display text-xs tracking-[0.3em] text-cv-paper uppercase"
          aria-label="Casa Vázquez, ir al inicio"
        >
          <span className="text-cv-ember">●</span> Casa Vázquez
        </Link>

        <ul className="hidden lg:flex items-center gap-8">
          {enlaces.map((e) => (
            <li key={e.href}>
              <Link
                href={e.href}
                className="text-sm text-cv-paper/70 hover:text-cv-paper transition-colors font-medium"
              >
                {e.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="#contacto"
          className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 bg-cv-ember text-cv-obsidian font-semibold text-sm rounded-full hover:bg-cv-paper transition-colors"
        >
          Cotizar
          <span aria-hidden>→</span>
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-cv-paper p-2"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-cv-paper/10 bg-cv-obsidian">
          <ul className="px-6 py-6 space-y-4">
            {enlaces.map((e) => (
              <li key={e.href}>
                <Link
                  href={e.href}
                  onClick={() => setOpen(false)}
                  className="block text-cv-paper/80 hover:text-cv-paper py-2"
                >
                  {e.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="#contacto"
                onClick={() => setOpen(false)}
                className="block w-full text-center mt-4 px-5 py-3 bg-cv-ember text-cv-obsidian font-semibold rounded-full"
              >
                Cotizar →
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
