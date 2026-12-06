const header = document.querySelector("header");
const bar = document.querySelector(".bar");
const menu = document.querySelector(".menu");
const navigation = document.getElementById("navigation");
const links = [...navigation.querySelectorAll('a[href^="#"]')];
const pages = [...document.querySelectorAll(".page")];
const main = document.querySelector("main");
const theme = document.querySelector(".theme");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

document.documentElement.classList.add("enhanced");
menu.hidden = false;
theme.hidden = false;

function setMenu(open) {
  bar.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menu.addEventListener("click", () => setMenu(!bar.classList.contains("open")));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && bar.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
navigation.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});

function showPage(moveFocus) {
  const hash = location.hash.slice(1);
  if (hash === "main" && moveFocus) {
    main.focus();
    return;
  }
  const target = document.getElementById(hash || "about");
  const activePage = target?.closest(".page") || pages[0];
  for (const page of pages) page.hidden = page !== activePage;
  const current = activePage.id;
  for (const link of links) {
    if (link.hash === "#" + current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  document.title = current === "about" ? "Wenbo Li | Robotics & Machine Learning" :
    links.find(link => link.hash === "#" + current).textContent + " | Wenbo Li";
  setMenu(false);
  if (moveFocus) main.focus({ preventScroll: true });
  if (target && target !== activePage && target.closest(".page")) target.scrollIntoView();
  else window.scrollTo(0, 0);
}
if (pages.length) {
  window.addEventListener("hashchange", () => showPage(true));
  showPage(false);
}
function updateHeader() { header.classList.toggle("scrolled", window.scrollY > 8); }
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

let preference;
try { preference = localStorage.getItem("wenbo-theme"); } catch {}
function applyTheme() {
  const dark = preference ? preference === "dark" : systemTheme.matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  theme.title = dark ? "Switch to light theme" : "Switch to dark theme";
  theme.setAttribute("aria-label", theme.title);
  document.querySelector('meta[name="theme-color"]').content = dark ? "#0f172a" : "#fefffe";
}
theme.addEventListener("click", () => {
  preference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("wenbo-theme", preference); } catch {}
  applyTheme();
});
systemTheme.addEventListener("change", applyTheme);
applyTheme();

const copy = document.getElementById("copy");
const citation = document.getElementById("bibtex");
const status = document.getElementById("copy-status");
if (copy && navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent);
      copy.textContent = "Copied";
      status.textContent = "Citation copied to clipboard.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(citation);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = "Press Ctrl+C or ⌘C to copy";
    }
  });
  document.getElementById("citation").addEventListener("toggle", () => {
    copy.textContent = "Copy citation";
    status.textContent = "";
  });
}
