import type { MenuButtonProps } from "../hooks/types";
import { cn } from "../../lib/cn";

type ExtendedMenuButtonProps = MenuButtonProps & {
  isDarkHeader?: boolean;
};

export default function MenuButton({
  isOpen,
  onToggle,
  isDarkHeader = false,
}: ExtendedMenuButtonProps) {
  const barColor = isDarkHeader || isOpen ? "bg-white" : "bg-neutral-950";

  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "relative flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden",
        isDarkHeader || isOpen
          ? "border-white/15 bg-white/[0.06] hover:bg-white/[0.12]"
          : "border-neutral-950/15 bg-neutral-950/[0.04] hover:bg-neutral-950/[0.08]"
      )}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      aria-controls="mobile-navigation"
    >
      <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
      <span
        className={`absolute h-[2px] w-4 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${barColor} ${
          isOpen ? "rotate-45 translate-y-0" : "-translate-y-[4px]"
        }`}
      />
      <span
        className={`absolute h-[2px] w-4 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${barColor} ${
          isOpen ? "-rotate-45 translate-y-0" : "translate-y-[4px]"
        }`}
      />
    </button>
  );
}
