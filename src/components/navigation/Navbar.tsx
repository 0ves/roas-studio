import { useEffect, useState } from "react";

import Logo from "./Logo";
import DesktopNav from "./DesktopNav";
import CTAButton from "./CTAButton";
import MenuButton from "./MenuButton";
import MobileNav from "./MobileNav";

import { siteConfig } from "../../data/site";
import { cn } from "../../lib/cn";
import { useScroll } from "../hooks/useScroll";
import { useActiveSection } from "../hooks/useActiveSection";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { isScrolled } = useScroll();
  const activeSection = useActiveSection(isMenuOpen);
  const isDarkHeader = !isScrolled || isMenuOpen;

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    document.documentElement.style.overflow = isMenuOpen ? "hidden" : "";
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-out",
          isMenuOpen
            ? "bg-transparent border-b border-white/10"
            : isScrolled
            ? "bg-white/85 border-b border-neutral-200/80 shadow-sm backdrop-blur-xl"
            : "bg-black/25 border-b border-white/10 backdrop-blur-md"
        )}
      >
        <nav className="mx-auto grid h-20 max-w-[1320px] grid-cols-[1fr_auto_auto] items-center gap-6 px-6 lg:gap-10 lg:px-10">
          <Logo isDarkHeader={isDarkHeader} />

          <DesktopNav activeSection={activeSection} isDarkHeader={isDarkHeader} />

          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <CTAButton
                href={siteConfig.cta.href}
                label={siteConfig.cta.label}
                isDarkHeader={isDarkHeader}
              />
            </div>

            <MenuButton
              isOpen={isMenuOpen}
              onToggle={toggleMenu}
              isDarkHeader={isDarkHeader}
            />
          </div>
        </nav>
      </header>

      <MobileNav
        isOpen={isMenuOpen}
        activeSection={activeSection}
        onClose={closeMenu}
      />
    </>
  );
}
