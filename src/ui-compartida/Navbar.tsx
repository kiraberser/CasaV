"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

const divisiones = [
  { href: "/pinturas-prisa", label: "Pinturas Prisa", desc: "Pinturas e impermeabilizantes" },
  { href: "/grupo-heyna", label: "Grupo Heyna", desc: "Maquinaria pesada" },
  { href: "/disensa", label: "Disensa", desc: "Ferretería y materiales" },
];

const enlaces = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#proceso", label: "Proceso" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [divOpen, setDivOpen] = useState(false);
  const [mobileDivOpen, setMobileDivOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDivOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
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
            src="/logos/WhatsApp-Image-2026-04-17-at-2.31.13-PM.webp"
            alt="Logo de Grupo Casa Vázquez"
            width={44}
            height={44}
            className="h-11 w-11 object-contain rounded-md"
            unoptimized
          />
          <span className="font-sans font-bold text-sm tracking-wider uppercase text-gcv-charcoal">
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

          {/* Divisiones dropdown — highlighted */}
          <li className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDivOpen(!divOpen)}
              className={cn(
                "flex items-center gap-1.5 text-sm font-bold px-4 py-2 rounded-full transition-all",
                divOpen
                  ? "bg-gcv-green text-white"
                  : "bg-gcv-green/10 text-gcv-green hover:bg-gcv-green hover:text-white"
              )}
            >
              Divisiones
              <ChevronDown
                size={16}
                className={cn("transition-transform duration-200", divOpen && "rotate-180")}
              />
            </button>

            {divOpen && (
              <div className="absolute top-full right-0 mt-3 w-72 bg-white rounded-xl shadow-xl border border-gcv-line overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                {divisiones.map((d) => (
                  <Link
                    key={d.href}
                    href={d.href}
                    onClick={() => setDivOpen(false)}
                    className="flex flex-col gap-0.5 px-5 py-4 hover:bg-gcv-green/5 transition-colors border-b border-gcv-line last:border-b-0"
                  >
                    <span className="text-sm font-semibold text-gcv-charcoal">
                      {d.label}
                    </span>
                    <span className="text-xs text-gcv-graphite">
                      {d.desc}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </li>
        </ul>

        {/* Desktop CTA */}
        <Link
          href="#contacto"
          className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 bg-gcv-green text-white font-semibold text-sm rounded-full hover:bg-gcv-greenDeep transition-colors"
        >
          Contáctanos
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

            {/* Mobile divisiones toggle */}
            <li>
              <button
                onClick={() => setMobileDivOpen(!mobileDivOpen)}
                className="flex items-center justify-between w-full bg-gcv-green/10 text-gcv-green hover:bg-gcv-green hover:text-white py-3 px-4 rounded-xl font-bold transition-all"
              >
                Divisiones
                <ChevronDown
                  size={18}
                  className={cn("transition-transform duration-200", mobileDivOpen && "rotate-180")}
                />
              </button>
              {mobileDivOpen && (
                <ul className="ml-4 mt-2 space-y-2 border-l-2 border-gcv-green/20 pl-4">
                  {divisiones.map((d) => (
                    <li key={d.href}>
                      <Link
                        href={d.href}
                        onClick={() => { setOpen(false); setMobileDivOpen(false); }}
                        className="block py-2"
                      >
                        <span className="text-sm font-semibold text-gcv-charcoal">{d.label}</span>
                        <span className="block text-xs text-gcv-graphite">{d.desc}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li>
              <Link
                href="#contacto"
                onClick={() => setOpen(false)}
                className="block w-full text-center mt-4 px-5 py-3 bg-gcv-green text-white font-semibold rounded-full hover:bg-gcv-greenDeep transition-colors"
              >
                Contáctanos
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
