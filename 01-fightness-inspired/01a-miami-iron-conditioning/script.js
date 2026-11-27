const header = document.getElementById("site-header");
const menu = document.getElementById("site-menu");

function syncNavLayout() {
  if (!header || !menu) return;
  const inner = header.querySelector(".header-inner");
  header.classList.add("is-wide");
  const fits = inner.scrollWidth <= inner.clientWidth;
  header.classList.toggle("is-wide", fits);
  if (fits) menu.removeAttribute("popover");
  else menu.setAttribute("popover", "auto");
}

if (header) {
  new ResizeObserver(syncNavLayout).observe(header);
  window.addEventListener("DOMContentLoaded", syncNavLayout);
}

const programData = {
  pt: {
    meta: "Level: All Levels · Duration: 12 Weeks+",
    title: "In-Studio Personal Training",
    desc: "Customized in-person training at our private Wynwood floor designed to build lean muscle, posture, and lasting South Florida stamina.",
    img: "assets/gym-floor.jpg",
    pills: ["Strength", "Fat Loss", "Mobility", "Custom Plan"],
  },
  "1on1": {
    meta: "Level: Intermediate – Advanced · Duration: 3 – 6 Months",
    title: "1-on-1 Performance Coaching",
    desc: "Precision programming focused entirely on your force output, body composition, and executive recovery metrics.",
    img: "assets/square-feature.jpg",
    pills: ["Force Plates", "Periodization", "Accountability", "Recovery"],
  },
  online: {
    meta: "Level: All Levels · Duration: Monthly Hybrid",
    title: "Hybrid & Travel Coaching",
    desc: "Train in Wynwood when you're in Miami and follow seamless hotel-gym sessions whenever you fly out of MIA.",
    img: "assets/conditioning.jpg",
    pills: ["App Logging", "Form Video Review", "Flexible Split", "Macro Targets"],
  },
  transform: {
    meta: "Level: Committed · Duration: 90 Days",
    title: "90-Day Miami Transformation",
    desc: "A structured, results-driven block engineered to reshape your physique, energy, and daily training habits.",
    img: "assets/process-1.jpg",
    pills: ["4x/Week Floor", "InBody Scans", "Nutrition Blueprint", "Weekly Check-in"],
  },
};

const tabs = document.querySelectorAll(".prog-tab");
const pMeta = document.getElementById("prog-meta");
const pTitle = document.getElementById("prog-title");
const pDesc = document.getElementById("prog-desc");
const pImg = document.getElementById("prog-img");
const pPills = document.getElementById("prog-pills");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const item = programData[tab.dataset.prog];
    if (!item) return;
    tabs.forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    pMeta.textContent = item.meta;
    pTitle.textContent = item.title;
    pDesc.textContent = item.desc;
    pImg.src = item.img;
    pPills.innerHTML = item.pills.map((p) => `<span>${p}</span>`).join("");
  });
});

const form = document.getElementById("consult-form");
const statusEl = document.getElementById("form-status");
if (form && statusEl) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.querySelector(":invalid")?.focus();
      statusEl.textContent = "Please complete all required fields to book your Miami consultation.";
      statusEl.style.color = "#fca5a5";
      return;
    }
    const name = form.elements.full_name.value.trim();
    statusEl.style.color = "#a7f3d0";
    statusEl.textContent = `Thanks, ${name}! Our Wynwood coaching desk will text you within 2 hours to confirm your slot.`;
    form.reset();
  });
}
