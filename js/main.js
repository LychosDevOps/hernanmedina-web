// El WebP puede fallar antes de que se ejecute este script diferido.
const networkImage = document.querySelector("img.network");
function useJpeg() {
  networkImage.removeAttribute("srcset");
}
if (networkImage.complete && !networkImage.naturalWidth) {
  useJpeg();
} else {
  networkImage.addEventListener("error", useJpeg, { once: true });
}

const header = document.querySelector(".site-header");
const toggle = header.querySelector(".nav-toggle");
const nav = document.getElementById("primary-nav");
const links = [...nav.querySelectorAll("a")];

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
}

header.classList.add("enhanced");
toggle.hidden = false;
toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
nav.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});

function closeOutside(event) {
  if (!header.contains(event.target)) setMenu(false);
}

document.addEventListener("click", closeOutside);
document.addEventListener("focusin", closeOutside);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});
window.matchMedia("(min-width: 950px)").addEventListener("change", () => setMenu(false));

// The contact section may be shorter than the available viewport.
const targets = links.map(link => document.querySelector(link.hash));
function markSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const threshold = header.offsetHeight + 50;
  const current = atEnd ? targets.at(-1) : targets.findLast(target =>
    target.getBoundingClientRect().top <= threshold
  );
  if (nav.querySelector("[aria-current]")?.hash === "#" + current?.id) return;
  links.forEach((link, index) => {
    if (targets[index] === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", markSection, { passive: true });
window.addEventListener("resize", markSection);
markSection();
