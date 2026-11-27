const header = document.getElementById("site-header");
const menu = document.getElementById("site-menu");

function syncNav() {
  if (!header || !menu) return;
  const inner = header.querySelector(".header-inner");
  header.classList.add("is-wide");
  const fits = inner.scrollWidth <= inner.clientWidth;
  header.classList.toggle("is-wide", fits);
  if (fits) menu.removeAttribute("popover");
  else menu.setAttribute("popover", "auto");
}

if (header) {
  new ResizeObserver(syncNav).observe(header);
  window.addEventListener("DOMContentLoaded", syncNav);
}

const form = document.getElementById("tampa-form");
const status = document.getElementById("t-status");
if (form && status) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.querySelector(":invalid")?.focus();
      status.textContent = "Please fill out your name and a valid email address.";
      status.style.color = "#fca5a5";
      return;
    }
    status.style.color = "#93c5fd";
    status.textContent = `Confirmed, ${form.elements.name.value.trim()}! Check your inbox for your Channelside pass.`;
    form.reset();
  });
}
