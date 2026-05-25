"use client";

import { InstagramEmbed, FacebookEmbed } from "react-social-media-embed";
import type { Empresa } from "@/empresas/tipos";

type PostRed = {
  url: string;
  tipo: "instagram" | "facebook";
};

type Props = {
  empresa: Empresa;
  posts: PostRed[];
  titulo?: string;
  subtitulo?: string;
};

export function RedesSocialesSucursal({
  empresa,
  posts,
  titulo = "Síguenos en redes",
  subtitulo = "Conoce nuestro día a día, proyectos y novedades.",
}: Props) {
  const { marca } = empresa;
  const acento = marca?.colores.acento1 ?? empresa.identidad.acento;
  const fondo = marca?.colores.fondo ?? empresa.identidad.fondoPrincipal;
  const texto = marca?.colores.texto ?? empresa.identidad.textoSobreFondo;
  const fontDisplay = marca?.tipografia.titulo ?? "font-sans";
  const fontBody = marca?.tipografia.cuerpo ?? "font-sans";

  return (
    <section
      id="redes"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: fondo, color: texto }}
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <span
            className="h-1 w-12 rounded-full"
            style={{ background: acento }}
            aria-hidden
          />
          <span
            className={`${fontBody} text-[10px] tracking-[0.4em] uppercase font-semibold`}
            style={{ color: acento }}
          >
            Redes sociales
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-12 lg:mb-16">
          <h2
            className={`lg:col-span-7 ${fontDisplay} font-bold text-4xl lg:text-6xl uppercase leading-[1.05] tracking-tight`}
          >
            {titulo}
          </h2>
          <p
            className={`lg:col-span-5 ${fontBody} text-base lg:text-lg leading-relaxed self-end opacity-80`}
          >
            {subtitulo}
          </p>
        </div>

        {/* Posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {posts.map((post) => (
            <div
              key={post.url}
              className="rounded-2xl overflow-hidden bg-white/5 border border-white/10 h-[600px]"
            >
              {post.tipo === "instagram" ? (
                <InstagramEmbed
                  url={post.url}
                  width="100%"
                  captioned
                />
              ) : (
                <FacebookEmbed
                  url={post.url}
                  width="100%"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export type { PostRed };
