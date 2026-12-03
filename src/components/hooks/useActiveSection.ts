import { useEffect, useState } from "react";
import { siteConfig } from "../../data/site";

export function useActiveSection(isMenuOpen: boolean) {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const path = window.location.pathname.replace(/\/+$/, "") || "/";

    if (path === "/work") {
      setActiveSection("work");
      return;
    }

    if (path === "/influencer-marketing") {
      setActiveSection("influencer-marketing");
      return;
    }

    const sections = siteConfig.navigation
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isMenuOpen) return;

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.35,
        rootMargin: "-80px 0px -40% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [isMenuOpen]);

  return activeSection;
}
