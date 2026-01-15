const pillarData = [
  {
    title: "Sensing & hardware",
    body: "Industrial-grade gas, smoke, and temperature sensors with self-test routines and OTA calibration.",
    badge: "Edge ready",
  },
  {
    title: "Connectivity",
    body: "LoRaWAN, Wi‑Fi, and LTE options with secure boot and signed firmware updates.",
    badge: "Secure by design",
  },
  {
    title: "Cloud visibility",
    body: "Dashboards, alerts, and integrations via REST and MQTT. Export events to your SIEM.",
    badge: "APIs included",
  },
  {
    title: "Field support",
    body: "Provisioning playbooks, network surveys, and deployment kits for multi-site rollouts.",
    badge: "Deploy fast",
  },
];

const productFeatures = [
  "Dual sensing: flame, smoke, and combustible gas with cross-validation",
  "Edge anomaly detection with sub-second alerting",
  "Local siren plus cloud escalation via SMS, email, and webhook",
  "Rugged enclosure for kitchens, factories, and fleet depots",
  "Self-test and health telemetry for compliance reporting",
];

const stepsData = [
  {
    title: "Survey",
    body: "Map risk zones and pick the right sensing mix for each area.",
  },
  {
    title: "Install",
    body: "Mount, power, and pair devices. Auto-provision to your workspace.",
  },
  {
    title: "Monitor",
    body: "View live telemetry, alerts, and maintenance signals across sites.",
  },
  {
    title: "Improve",
    body: "Review trends, reduce false positives, and keep compliance-ready reports.",
  },
];

const faqData = [
  {
    q: "Where can I deploy Agni Rakshak?",
    a: "Commercial kitchens, factories, warehouses, server rooms, fuel stations, and fleet depots.",
  },
  {
    q: "Does it work offline?",
    a: "Yes. Local alarms trigger even without connectivity, and alerts sync once online.",
  },
  {
    q: "How do I integrate with my systems?",
    a: "Use REST or MQTT to send events to your dashboards, ticketing tools, or SIEM.",
  },
  {
    q: "What about maintenance?",
    a: "Devices run self-tests and report health. You get proactive service reminders.",
  },
];

function createBadge(text) {
  const badge = document.createElement("span");
  badge.className = "badge";
  const dot = document.createElement("span");
  dot.className = "dot";
  badge.append(dot, text);
  return badge;
}

function renderPillars(target) {
  const frag = document.createDocumentFragment();
  pillarData.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    const title = document.createElement("h3");
    title.textContent = item.title;
    const body = document.createElement("p");
    body.textContent = item.body;
    const badge = createBadge(item.badge);
    card.append(title, body, badge);
    frag.append(card);
  });
  target.append(frag);
}

function renderProductFeatures(target) {
  const frag = document.createDocumentFragment();
  productFeatures.forEach((text, index) => {
    const li = document.createElement("li");
    li.className = "feature-item";
    const icon = document.createElement("span");
    icon.className = "icon";
    icon.textContent = String.fromCharCode(0x2713); // checkmark
    const copy = document.createElement("span");
    copy.textContent = text;
    li.append(icon, copy);
    li.setAttribute("data-index", index + 1);
    frag.append(li);
  });
  target.append(frag);
}

function renderSteps(target) {
  const frag = document.createDocumentFragment();
  stepsData.forEach((item, idx) => {
    const step = document.createElement("article");
    step.className = "step";
    const num = document.createElement("div");
    num.className = "step-number";
    num.textContent = String(idx + 1).padStart(2, "0");
    const title = document.createElement("h3");
    title.textContent = item.title;
    const body = document.createElement("p");
    body.textContent = item.body;
    step.append(num, title, body);
    frag.append(step);
  });
  target.append(frag);
}

function renderFaq(target) {
  const frag = document.createDocumentFragment();
  faqData.forEach((item) => {
    const wrap = document.createElement("article");
    wrap.className = "faq-item";
    const q = document.createElement("h3");
    q.textContent = item.q;
    const a = document.createElement("p");
    a.textContent = item.a;
    wrap.append(q, a);
    frag.append(wrap);
  });
  target.append(frag);
}

export function renderPageSections() {
  const pillarGrid = document.querySelector("#pillar-grid");
  const productList = document.querySelector("#product-feature-list");
  const stepsGrid = document.querySelector("#steps-grid");
  const faqList = document.querySelector("#faq-list");

  if (pillarGrid) renderPillars(pillarGrid);
  if (productList) renderProductFeatures(productList);
  if (stepsGrid) renderSteps(stepsGrid);
  if (faqList) renderFaq(faqList);
}
