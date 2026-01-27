// Product Features - Agnirakshak
const productFeatures = [
  "Detects flame failure & gas leaks in real time",
  "Designed for Indian LPG kitchens",
  "Embedded fail-safe logic with alerts",
  "IoT-ready for monitoring & logging",
];

// Why Safety-Critical Systems Need More Than Sensors
const whyData = [
  {
    title: "Built for Indian Conditions",
    body: "Reliability over gimmicks — designed for real-world challenges.",
  },
  {
    title: "Power Cut Resilient",
    body: "Systems that work through outages, false triggers, and sensor failures.",
  },
  {
    title: "Fail-Safe Design",
    body: "Built-in redundancy and backup mechanisms for critical scenarios.",
  },
  {
    title: "Real-World Tested",
    body: "Validated with actual deployment scenarios, not just lab conditions.",
  },
];

// Engineering Capabilities
const capabilitiesData = [
  { icon: "⚡", text: "Embedded firmware & real-time logic" },
  { icon: "📡", text: "Sensor-based safety systems" },
  { icon: "🔌", text: "ESP32-class IoT architectures" },
  { icon: "☁️", text: "Cloud dashboards, alerts & logs" },
  { icon: "🔋", text: "Power backup & fail-safe design" },
];

// Use Cases / Applications
const useCasesData = [
  { icon: "🏠", text: "Household gas & flame safety", pipeline: false },
  { icon: "🍳", text: "Commercial kitchens & hotels", pipeline: false },
  { icon: "🏭", text: "Industrial gas monitoring", pipeline: false },
  { icon: "❄️", text: "Cold-chain & asset monitoring", pipeline: true },
];

function renderProductFeatures(target) {
  const frag = document.createDocumentFragment();
  productFeatures.forEach((text) => {
    const li = document.createElement("li");
    li.className = "feature-item";
    const icon = document.createElement("span");
    icon.className = "icon";
    icon.textContent = "✓";
    const copy = document.createElement("span");
    copy.textContent = text;
    li.append(icon, copy);
    frag.append(li);
  });
  target.append(frag);
}

function renderWhySection(target) {
  const frag = document.createDocumentFragment();
  whyData.forEach((item) => {
    const card = document.createElement("article");
    card.className = "why-card";
    const title = document.createElement("h3");
    title.textContent = item.title;
    const body = document.createElement("p");
    body.textContent = item.body;
    card.append(title, body);
    frag.append(card);
  });
  target.append(frag);
}

function renderCapabilities(target) {
  const frag = document.createDocumentFragment();
  capabilitiesData.forEach((item) => {
    const div = document.createElement("div");
    div.className = "capability-item";
    const icon = document.createElement("span");
    icon.className = "capability-icon";
    icon.textContent = item.icon;
    const text = document.createElement("span");
    text.textContent = item.text;
    div.append(icon, text);
    frag.append(div);
  });
  target.append(frag);
}

function renderUseCases(target) {
  const frag = document.createDocumentFragment();
  useCasesData.forEach((item) => {
    const div = document.createElement("div");
    div.className = "use-case-item" + (item.pipeline ? " pipeline" : "");
    const icon = document.createElement("span");
    icon.className = "use-case-icon";
    icon.textContent = item.icon;
    const text = document.createElement("span");
    text.textContent = item.text;
    div.append(icon, text);
    frag.append(div);
  });
  target.append(frag);
}

export function renderPageSections() {
  const productList = document.querySelector("#product-feature-list");
  const whyGrid = document.querySelector("#why-grid");
  const capabilitiesGrid = document.querySelector("#capabilities-grid");
  const useCasesGrid = document.querySelector("#use-cases-grid");

  if (productList) renderProductFeatures(productList);
  if (whyGrid) renderWhySection(whyGrid);
  if (capabilitiesGrid) renderCapabilities(capabilitiesGrid);
  if (useCasesGrid) renderUseCases(useCasesGrid);
}
