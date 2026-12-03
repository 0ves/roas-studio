import type { MenuButtonProps } from "../hooks/types";

type ExtendedMenuButtonProps = MenuButtonProps & {
  isDarkHeader?: boolean;
};

export default function MenuButton({
  isOpen,
  onToggle,
  isDarkHeader = false,
}: ExtendedMenuButtonProps) {
  const barColor = isDarkHeader && !isOpen ? "bg-white" : "bg-neutral-950";

  return (
    <button
      type="button"
      onClick={onToggle}
      className="relative flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      aria-controls="mobile-navigation"
    >
      <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
      <span
        className={`absolute h-[2px] w-5 rounded-full transition-all duration-300 ${barColor} ${
          isOpen ? "rotate-45 translate-y-0" : "-translate-y-1.5"
        }`}
      />
      <span
        className={`absolute h-[2px] w-5 rounded-full transition-all duration-300 ${barColor} ${
          isOpen ? "-rotate-45 translate-y-0" : "translate-y-1.5"
        }`}
      />
    </button>
  );
}
