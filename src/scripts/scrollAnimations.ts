import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const heroStaggerItems = gsap
    .utils.toArray<HTMLElement>("[data-hero-stagger]")
    .filter((el) => el.dataset.animated !== "true");

  if (heroStaggerItems.length) {
    heroStaggerItems.forEach((el) => {
      el.dataset.animated = "true";
    });
    gsap.fromTo(
      heroStaggerItems,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }
    );
  }

  const revealItems = gsap
    .utils.toArray<HTMLElement>("[data-reveal]")
    .filter((el) => el.dataset.animated !== "true");

  revealItems.forEach((el, index) => {
    el.dataset.animated = "true";
    gsap.fromTo(
      el,
      { opacity: 0, y: 26 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        delay: Math.min((index % 3) * 0.05, 0.15),
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true,
        },
      }
    );
  });

  // Scroll-scrubbed parallax layers across Hero, Work, Services, and Footer
  const parallaxItems = gsap
    .utils.toArray<HTMLElement>("[data-parallax]")
    .filter((el) => el.dataset.parallaxInit !== "true");

  parallaxItems.forEach((el) => {
    el.dataset.parallaxInit = "true";
    const speed = Number(el.dataset.parallaxSpeed || -40);
    const triggerEl = el.closest("section, footer") || el;

    gsap.fromTo(
      el,
      { y: -speed * 0.35 },
      {
        y: speed,
        ease: "none",
        scrollTrigger: {
          trigger: triggerEl,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.1,
        },
      }
    );
  });

  ScrollTrigger.refresh();
}
