import Image from "next/image";

type Props = {
  className?: string;
  conTagline?: boolean;
  tamano?: "sm" | "md" | "lg" | "xl";
};

export function WordmarkPrisa({
  className = "",
  conTagline = true,
  tamano = "lg",
}: Props) {
  const logoSize = { sm: 64, md: 96, lg: 128, xl: 160 }[tamano];
  const textoClase = {
    sm: "text-2xl lg:text-3xl",
    md: "text-3xl lg:text-5xl",
    lg: "text-5xl lg:text-7xl",
    xl: "text-6xl lg:text-8xl",
  }[tamano];

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="flex items-center gap-5 lg:gap-7">
        <Image
          src="/logos/PinturasPrisa.jpeg"
          alt="Pinturas Prisa"
          width={logoSize}
          height={logoSize}
          className="object-contain rounded-xl"
          priority
        />
        <div className={`font-prisa-display font-extrabold leading-none tracking-tight text-prisa-white ${textoClase}`}>
          <span className="block">PINTURAS</span>
          <span className="block">PRISA</span>
        </div>
      </div>
      {conTagline && (
        <p className="font-prisa-body font-medium text-prisa-white text-xs lg:text-sm uppercase tracking-[0.5em] mt-5 lg:mt-7 opacity-90">
          PINTA BIEN TU VIDA
        </p>
      )}
    </div>
  );
}
