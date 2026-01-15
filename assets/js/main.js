import { renderPageSections } from "./components.js";

document.addEventListener("DOMContentLoaded", () => {
  renderPageSections();
  tagRevealTargets();
  initRevealAnimations();
  wireNavToggle();
  setYear();
  wireForm();
});

function wireNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector("#nav-menu");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  menu.addEventListener("click", (e) => {
    if (e.target instanceof HTMLElement && e.target.tagName === "A") {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

function setYear() {
  const el = document.querySelector("#year");
  if (el) el.textContent = new Date().getFullYear();
}

function tagRevealTargets() {
  const selectors = [
    ".hero-copy",
    ".hero-visual",
    ".card",
    ".product-copy",
    ".product-media",
    ".step",
    ".faq-item",
    ".contact-grid > div",
    ".contact-form",
    ".banner",
  ];

  selectors.forEach((selector) => {
    document
      .querySelectorAll(selector)
      .forEach((el) => el.classList.add("reveal"));
  });
}

function initRevealAnimations() {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const targets = document.querySelectorAll(".reveal");

  if (!targets.length) return;

  if (prefersReducedMotion) {
    targets.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

function wireForm() {
  const form = document.querySelector(".contact-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const submit = form.querySelector("button[type='submit']");
    if (submit) submit.textContent = "Sent";
  });
}
