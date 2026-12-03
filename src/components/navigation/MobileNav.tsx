import { ArrowUpRight } from "lucide-react";
import { cn } from "../../lib/cn";
import { siteConfig } from "../../data/site";

type MobileNavProps = {
  isOpen: boolean;
  activeSection?: string;
  onClose: () => void;
};

export default function MobileNav({
  isOpen,
  activeSection = "",
  onClose,
}: MobileNavProps) {
  return (
    <div
      id="mobile-navigation"
      aria-hidden={!isOpen}
      style={{
        clipPath: isOpen ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
        transition:
          "clip-path 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms ease",
      }}
      className={cn(
        "fixed inset-0 z-40 lg:hidden overflow-hidden text-white",
        "bg-[#04060D]/98 backdrop-blur-2xl",
        isOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      )}
    >
      {/* Ambient Radial Glow matching Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 18% 18%, rgba(173,255,47,0.16), transparent 42%), radial-gradient(circle at 85% 82%, rgba(25,25,112,0.55), transparent 50%)",
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between px-6 pt-24 pb-8">
        {/* Navigation Links with Staggered Reveal */}
        <nav className="flex flex-1 items-center" aria-label="Mobile navigation">
          <ul className="w-full divide-y divide-white/10">
            {siteConfig.navigation.map((item, index) => {
              const isActive = activeSection === item.id;
              return (
                <li
                  key={item.id}
                  style={{
                    transitionDelay: isOpen ? `${90 + index * 55}ms` : "0ms",
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className={cn(
                    "transition-all duration-500",
                    isOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-0"
                  )}
                >
                  <a
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-center justify-between py-4"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={cn(
                          "font-mono text-xs tabular-nums transition-colors duration-300",
                          isActive
                            ? "text-[#ADFF2F]"
                            : "text-white/40 group-hover:text-[#ADFF2F]"
                        )}
                      >
                        [{String(index + 1).padStart(2, "0")}]
                      </span>

                      <span
                        className={cn(
                          "font-display text-3xl font-semibold tracking-tight transition-all duration-300 group-hover:translate-x-2",
                          isActive
                            ? "text-[#ADFF2F]"
                            : "text-white/90 group-hover:text-white"
                        )}
                      >
                        {item.label}
                      </span>
                    </div>

                    <ArrowUpRight
                      size={20}
                      className="text-white/35 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ADFF2F]"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom CTA & Info */}
        <div
          style={{
            transitionDelay: isOpen ? "360ms" : "0ms",
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className={cn(
            "flex flex-col gap-5 border-t border-white/12 pt-6 transition-all duration-500",
            isOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          )}
        >
          <a
            href={siteConfig.cta.href}
            onClick={onClose}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#ADFF2F] px-6 text-sm font-semibold text-black transition-all duration-300 hover:bg-[#9ae622]"
          >
            <span>{siteConfig.cta.label}</span>
            <ArrowUpRight size={16} />
          </a>

          <div className="font-mono flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-white/45">
            <span>{siteConfig.location.city}, India</span>
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
              className="hover:text-[#ADFF2F]"
            >
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
