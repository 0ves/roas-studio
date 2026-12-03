import { createLenis } from "../lib/lenis";
import { initScrollAnimations } from "./scrollAnimations";

function init() {
  createLenis();
  initScrollAnimations();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

document.addEventListener("astro:page-load", init);
