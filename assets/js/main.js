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
    ".product-copy",
    ".product-media",
    ".why-card",
    ".capability-item",
    ".use-case-item",
    ".about-content",
    ".founder-card",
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
    "(prefers-reduced-motion: reduce)",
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
    { threshold: 0.15, rootMargin: "0px 0px -5% 0px" },
  );

  targets.forEach((el) => observer.observe(el));
}

function wireForm() {
  const form = document.querySelector(".contact-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const submit = form.querySelector("button[type='submit']");
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const organization = String(formData.get("organization") || "").trim();
    const enquiryType = String(formData.get("enquiry-type") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = name
      ? `New enquiry from ${name}`
      : "New enquiry from website";

    const bodyLines = [
      `Name: ${name || "-"}`,
      `Email: ${email || "-"}`,
      `Organization: ${organization || "-"}`,
      `Enquiry Type: ${enquiryType || "-"}`,
      "",
      "Message:",
      message || "-",
    ];

    const mailto = `mailto:info@pawanputrasolutions.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    if (submit) {
      submit.textContent = "Opening email client…";
    }

    const openEmailClient = () => {
      window.location.href = mailto;
      window.setTimeout(() => {
        window.open(mailto, "_self");
      }, 150);
    };

    openEmailClient();

    if (submit) {
      window.setTimeout(() => {
        submit.textContent = "Send Enquiry";
      }, 1500);
    }
  });
}
