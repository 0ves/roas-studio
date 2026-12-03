type LogoProps = {
  className?: string;
  isDarkHeader?: boolean;
};

export default function Logo({ className = "", isDarkHeader = false }: LogoProps) {
  return (
    <a
      href="/"
      className={`inline-flex items-center gap-2.5 font-display text-[15px] font-bold tracking-[-0.03em] transition-colors duration-300 ${
        isDarkHeader ? "text-white/90" : "text-neutral-950/90"
      } ${className}`}
    >
      {/* Visual rhyme of roas.svg: precision square frame + central lime beacon */}
      <span
        className={`relative flex h-6 w-6 items-center justify-center rounded-[7px] border transition-colors duration-300 ${
          isDarkHeader
            ? "border-white/25 bg-white/[0.06]"
            : "border-neutral-950/20 bg-neutral-950/[0.04]"
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-[#ADFF2F] shadow-[0_0_10px_rgba(173,255,47,0.85)]" />
      </span>
      <span>ROAS STUDIO</span>
    </a>
  );
}
