"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Empresa } from "@/empresas";

type Props = {
  empresa: Empresa;
  enlaces?: { href: string; label: string }[];
};

const enlacesPorDefecto = [
  { href: "#servicios", label: "Servicios" },
  { href: "#sobre", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
];

const divisiones = [
  { id: "pinturas-prisa", href: "/pinturas-prisa", label: "Pinturas Prisa", desc: "Pinturas e impermeabilizantes" },
  { id: "grupo-heyna", href: "/grupo-heyna", label: "Grupo Heyna", desc: "Maquinaria pesada" },
  { id: "disensa", href: "/disensa", label: "Disensa", desc: "Ferretería y materiales" },
];

export function NavbarSucursal({ empresa, enlaces = enlacesPorDefecto }: Props) {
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

  const marca = empresa.marca;
  const fontCuerpo = marca?.tipografia.cuerpo ?? "font-sans";
  const colorFondo = marca?.colores.fondo ?? empresa.identidad.fondoPrincipal;
  const colorTexto = marca?.colores.texto ?? empresa.identidad.textoSobreFondo;
  const colorAcento = marca?.colores.acento1 ?? empresa.identidad.acento;

  const otrasDivisiones = divisiones.filter((d) => d.id !== empresa.id);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        fontCuerpo
      )}
      style={{
        background: scrolled ? `${colorFondo}F0` : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : undefined,
        borderBottom: scrolled
          ? `1px solid ${colorTexto}1A`
          : "1px solid transparent",
        color: colorTexto,
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Left: breadcrumb + logo */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-xs uppercase tracking-[0.25em] opacity-60 hover:opacity-100 transition-opacity"
            aria-label="Regresar a Casa Vázquez"
          >
            ← Casa Vázquez
          </Link>
          <span className="opacity-25" aria-hidden>
            /
          </span>
          <Link
            href={`/${empresa.id}`}
            className="flex items-center gap-2"
            aria-label={empresa.nombre}
          >
            <Image
              src={empresa.logo}
              alt={`Logo ${empresa.nombre}`}
              width={36}
              height={36}
              className="h-9 w-9 object-contain rounded-lg"
              unoptimized
            />
            <span className="hidden md:inline-block text-sm font-semibold uppercase tracking-[0.18em]">
              {empresa.nombre}
            </span>
          </Link>
        </div>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-8">
          {enlaces.map((e) => (
            <li key={e.href}>
              <Link
                href={e.href}
                className="text-sm opacity-70 hover:opacity-100 transition-opacity font-medium"
              >
                {e.label}
              </Link>
            </li>
          ))}

          {/* Divisiones dropdown */}
          <li className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDivOpen(!divOpen)}
              className="flex items-center gap-1 text-sm opacity-70 hover:opacity-100 transition-opacity font-medium"
            >
              Divisiones
              <ChevronDown
                size={16}
                className={cn("transition-transform duration-200", divOpen && "rotate-180")}
              />
            </button>

            {divOpen && (
              <div
                className="absolute top-full right-0 mt-3 w-64 rounded-xl shadow-xl overflow-hidden"
                style={{
                  background: colorFondo,
                  border: `1px solid ${colorTexto}20`,
                }}
              >
                {otrasDivisiones.map((d, i) => (
                  <Link
                    key={d.href}
                    href={d.href}
                    onClick={() => setDivOpen(false)}
                    className="flex flex-col gap-0.5 px-5 py-4 transition-colors"
                    style={{
                      borderBottom: i < otrasDivisiones.length - 1 ? `1px solid ${colorTexto}15` : undefined,
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = `${colorTexto}10`)}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <span className="text-sm font-semibold" style={{ color: colorTexto }}>
                      {d.label}
                    </span>
                    <span className="text-xs" style={{ color: `${colorTexto}99` }}>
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
          className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 font-semibold text-sm rounded-full transition-opacity hover:opacity-90"
          style={{ background: colorAcento, color: colorFondo }}
        >
          Cotizar
          <span aria-hidden>→</span>
        </Link>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          style={{ color: colorTexto }}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          className="lg:hidden border-t"
          style={{
            borderColor: `${colorTexto}1A`,
            background: colorFondo,
          }}
        >
          <ul className="px-6 py-6 space-y-4">
            {enlaces.map((e) => (
              <li key={e.href}>
                <Link
                  href={e.href}
                  onClick={() => setOpen(false)}
                  className="block opacity-80 hover:opacity-100 py-2"
                >
                  {e.label}
                </Link>
              </li>
            ))}

            {/* Mobile divisiones toggle */}
            <li>
              <button
                onClick={() => setMobileDivOpen(!mobileDivOpen)}
                className="flex items-center justify-between w-full opacity-80 hover:opacity-100 py-2 font-medium"
              >
                Divisiones
                <ChevronDown
                  size={18}
                  className={cn("transition-transform duration-200", mobileDivOpen && "rotate-180")}
                />
              </button>
              {mobileDivOpen && (
                <ul
                  className="ml-4 mt-2 space-y-2 pl-4"
                  style={{ borderLeft: `2px solid ${colorAcento}40` }}
                >
                  {otrasDivisiones.map((d) => (
                    <li key={d.href}>
                      <Link
                        href={d.href}
                        onClick={() => { setOpen(false); setMobileDivOpen(false); }}
                        className="block py-2"
                      >
                        <span className="text-sm font-semibold">{d.label}</span>
                        <span className="block text-xs opacity-60">{d.desc}</span>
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
                className="block w-full text-center mt-4 px-5 py-3 font-semibold rounded-full"
                style={{ background: colorAcento, color: colorFondo }}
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
