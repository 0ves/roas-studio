import { siteConfig } from "../../data/site";
import { cn } from "../../lib/cn";

type DesktopNavProps = {
  activeSection: string;
  isDarkHeader?: boolean;
};

export default function DesktopNav({
  activeSection,
  isDarkHeader = false,
}: DesktopNavProps) {
  return (
    <nav className="hidden items-center gap-9 lg:flex">
      {siteConfig.navigation.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <a
            key={item.id}
            href={item.href}
            className={cn(
              "relative py-2 text-[14px] font-medium tracking-tight transition-colors duration-200",
              isDarkHeader
                ? isActive
                  ? "text-white/95"
                  : "text-white/60 hover:text-white/90"
                : isActive
                ? "text-neutral-950/90"
                : "text-neutral-950/55 hover:text-neutral-950/90"
            )}
          >
            {item.label}

            <span
              className={cn(
                "absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-300",
                isDarkHeader ? "bg-[#ADFF2F]" : "bg-neutral-950",
                isActive ? "w-full" : "w-0"
              )}
            />
          </a>
        );
      })}
    </nav>
  );
}
