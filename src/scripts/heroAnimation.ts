import gsap from "gsap";
import { initHero3D } from "./hero3D";

export function initHeroAnimation() {
  const hero = document.querySelector<HTMLElement>("#hero-section");
  if (!hero || hero.dataset.animated === "true") return;
  hero.dataset.animated = "true";

  // Start interactive 3D polyhedron & particle canvas
  initHero3D();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  gsap.context(() => {
    const tl = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    tl.fromTo(
      "#hero-eyebrow",
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.5, clearProps: "transform,opacity" }
    )
      .fromTo(
        ".hero-line",
        { opacity: 0, yPercent: 105 },
        {
          opacity: 1,
          yPercent: 0,
          stagger: 0.09,
          duration: 0.75,
          clearProps: "transform,opacity",
        },
        "-=0.25"
      )
      .fromTo(
        "#hero-description",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.5, clearProps: "transform,opacity" },
        "-=0.4"
      )
      .fromTo(
        "#hero-buttons > *",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.45,
          clearProps: "transform,opacity",
        },
        "-=0.3"
      )
      .fromTo(
        "#hero-stats > div",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.45,
          clearProps: "transform,opacity",
        },
        "-=0.25"
      )
      .fromTo(
        ["#hero-depth-frame", "#hero-dashboard", "#hero-mobile", ".hero-3d-chip"],
        { opacity: 0, y: 24, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.09,
          duration: 0.7,
          clearProps: "opacity",
        },
        "-=0.6"
      );

    // Subtle floating idle motion inside the 3D stage
    const dashboard = hero.querySelector("#hero-dashboard");
    const mobile = hero.querySelector("#hero-mobile");
    const chips = hero.querySelectorAll(".hero-3d-chip");
    const stage = hero.querySelector("#hero-3d-stage");
    const card = hero.querySelector("#hero-card");

    if (dashboard) {
      gsap.to(dashboard, {
        y: -8,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }

    if (mobile) {
      gsap.to(mobile, {
        y: 8,
        duration: 2.9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }

    chips.forEach((chip, idx) => {
      gsap.to(chip, {
        y: idx % 2 === 0 ? -6 : 6,
        duration: 2.6 + idx * 0.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });

    // Interactive 3D perspective tilt on desktop pointer move
    if (window.matchMedia("(min-width: 1024px)").matches) {
      hero.addEventListener("mousemove", (e) => {
        const rect = hero.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        if (stage) {
          gsap.to(stage, {
            rotateY: nx * 14,
            rotateX: -ny * 10,
            duration: 0.75,
            ease: "power2.out",
          });
        }

        if (card) {
          gsap.to(card, {
            rotateY: nx * 4,
            rotateX: -ny * 3,
            duration: 0.9,
            ease: "power2.out",
          });
        }
      });

      hero.addEventListener("mouseleave", () => {
        gsap.to([stage, card].filter(Boolean), {
          rotateX: 0,
          rotateY: 0,
          duration: 0.9,
          ease: "power3.out",
        });
      });
    }
  }, hero);
}
