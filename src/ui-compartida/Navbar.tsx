"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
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
          ? "backdrop-blur-md bg-white/95 border-b border-gcv-line shadow-sm"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="#inicio"
          className="flex items-center gap-3"
          aria-label="Grupo Casa Vázquez, ir al inicio"
        >
          <Image
            src="https://mycasavazquez.com/wp-content/uploads/2026/04/cropped-WhatsApp-Image-2026-04-17-at-2.31.13-PM.jpeg"
            alt="GCV Logo"
            width={44}
            height={44}
            className="h-11 w-11 object-contain rounded-md"
            unoptimized
          />
          <span
            className={cn(
              "font-sans font-bold text-sm tracking-wider uppercase transition-colors",
              scrolled ? "text-gcv-charcoal" : "text-gcv-charcoal"
            )}
          >
            Grupo Casa Vázquez
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-8">
          {enlaces.map((e) => (
            <li key={e.href}>
              <Link
                href={e.href}
                className="text-sm text-gcv-graphite hover:text-gcv-green transition-colors font-medium"
              >
                {e.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <Link
          href="#contacto"
          className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 bg-gcv-green text-white font-semibold text-sm rounded-full hover:bg-gcv-greenDeep transition-colors"
        >
          Get Started
        </Link>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-gcv-charcoal p-2"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-gcv-line bg-white">
          <ul className="px-6 py-6 space-y-4">
            {enlaces.map((e) => (
              <li key={e.href}>
                <Link
                  href={e.href}
                  onClick={() => setOpen(false)}
                  className="block text-gcv-graphite hover:text-gcv-green py-2 font-medium"
                >
                  {e.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="#contacto"
                onClick={() => setOpen(false)}
                className="block w-full text-center mt-4 px-5 py-3 bg-gcv-green text-white font-semibold rounded-full hover:bg-gcv-greenDeep transition-colors"
              >
                Get Started
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
