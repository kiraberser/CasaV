import Image from "next/image";

type Props = {
  className?: string;
  conHolcim?: boolean;
  tamano?: "sm" | "md" | "lg" | "xl";
};

export function WordmarkDisensa({
  className = "",
  conHolcim = true,
  tamano = "lg",
}: Props) {
  const logoSize = { sm: 64, md: 96, lg: 128, xl: 160 }[tamano];
  const textoClase = {
    sm: "text-3xl lg:text-5xl",
    md: "text-4xl lg:text-6xl",
    lg: "text-6xl lg:text-8xl",
    xl: "text-7xl lg:text-9xl",
  }[tamano];

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="flex items-center gap-5 lg:gap-7">
        <Image
          src="/logos/disensa.jpeg"
          alt="Disensa"
          width={logoSize}
          height={logoSize}
          className="object-contain rounded-xl"
          priority
        />
        <span
          className={`font-disensa-display font-black text-disensa-white leading-[0.85] tracking-tight ${textoClase}`}
        >
          DISENSA
        </span>
      </div>
      {conHolcim && (
        <>
          <div className="h-px w-32 lg:w-48 bg-disensa-white/60 my-4 lg:my-5" aria-hidden />
          <p className="font-disensa-body font-bold text-disensa-white text-sm lg:text-base uppercase tracking-[0.25em]">
            HOLCIM
          </p>
        </>
      )}
    </div>
  );
}
