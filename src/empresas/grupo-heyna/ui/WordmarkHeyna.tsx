import Image from "next/image";

type Props = {
  className?: string;
  conTagline?: boolean;
  tamano?: "sm" | "md" | "lg";
  variante?: "oscuro" | "claro";
};

export function WordmarkHeyna({
  className = "",
  conTagline = true,
  tamano = "lg",
  variante = "claro",
}: Props) {
  const logoSize = { sm: 72, md: 96, lg: 128 }[tamano];
  const textoClase = {
    sm: "text-3xl lg:text-4xl",
    md: "text-4xl lg:text-6xl",
    lg: "text-5xl lg:text-7xl",
  }[tamano];

  const textColor = variante === "claro" ? "text-white" : "text-heyna-slate";
  const taglineOpacity = variante === "claro" ? "opacity-70" : "opacity-50";

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="flex items-center gap-5 lg:gap-7">
        <Image
          src="/logos/GrupoHeyna.jpeg"
          alt="Grupo Constructor Heyna"
          width={logoSize}
          height={logoSize}
          className="object-contain rounded-xl shadow-lg"
          priority
        />
        <div
          className={`font-heyna-display font-bold leading-none tracking-tight ${textoClase} ${textColor}`}
        >
          <span className="block">GRUPO</span>
          <span className="block">HEYNA</span>
        </div>
      </div>
      {conTagline && (
        <p
          className={`font-heyna-body font-light text-[10px] lg:text-xs uppercase tracking-[0.4em] mt-5 ${taglineOpacity} ${textColor}`}
        >
          GRUPO CONSTRUCTOR HEYNA S. DE R.L. DE C.V.
        </p>
      )}
    </div>
  );
}
