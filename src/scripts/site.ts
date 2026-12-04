// Small progressive enhancements. Without JS: menu is a <details>, all catalog groups are listed, nothing is hidden.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Header rule after scroll + active anchor
const header = document.querySelector<HTMLElement>(".site-header");
const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".site-nav a"));
if ("IntersectionObserver" in window && navLinks.length) {
  const map = new Map(navLinks.map((a) => [a.getAttribute("href")!.slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      navLinks.forEach((a) => a.classList.remove("is-active"));
      map.get(e.target.id)?.classList.add("is-active");
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
}

// Mobile menu closes after choosing an item
const menu = document.querySelector<HTMLDetailsElement>("details.menu");
menu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.removeAttribute("open")));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu?.open) { menu.removeAttribute("open"); menu.querySelector("summary")?.focus(); } });

// Catalog tabs (Motion 2: marker slides to the chosen age)
const tablist = document.querySelector<HTMLElement>("[data-tabs]");
const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-tabs] [role=tab]"));
const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")!) as HTMLElement);
function select(index: number, focus = false) {
  tabs.forEach((t, i) => {
    const on = i === index;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    panels[i].hidden = !on;
    panels[i].classList.toggle("is-entering", on && !reduce);
  });
  tablist?.style.setProperty("--idx", String(index));
  if (focus) tabs[index].focus();
}
if (tabs.length) {
  select(0);
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      const k = e.key;
      if (k === "ArrowRight" || k === "ArrowLeft" || k === "Home" || k === "End") {
        e.preventDefault();
        const n = k === "Home" ? 0 : k === "End" ? tabs.length - 1 : (i + (k === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        select(n, true);
      }
    });
  });
  // Hero age segments open the matching group
  document.querySelectorAll<HTMLAnchorElement>(".age-seg__link[data-group]").forEach((a) => {
    a.addEventListener("click", (e) => {
      const i = tabs.findIndex((t) => t.dataset.group === a.dataset.group);
      if (i < 0) return;
      e.preventDefault();
      select(i);
      document.getElementById("catalog")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", "#catalog");
      tabs[i].focus({ preventScroll: true });
    });
  });
  const hash = location.hash.replace("#group-", "");
  const fromHash = tabs.findIndex((t) => t.dataset.group === hash);
  if (fromHash > 0) select(fromHash);
}

// Demo form: never sends and never pretends to send
document.querySelector<HTMLFormElement>("[data-demo-form]")?.addEventListener("submit", (e) => e.preventDefault());

// Mobile action bar (Motion 5): shown after the hero, hidden over the trial form and contacts
const bar = document.querySelector<HTMLElement>("[data-action-bar]");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  const state = { hero: true, trial: false, contacts: false };
  const update = () => bar.classList.toggle("is-shown", !state.hero && !state.trial && !state.contacts);
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const id = (e.target as HTMLElement).id as keyof typeof state;
      state[id] = e.isIntersecting;
    }
    update();
  }, { rootMargin: "-100px 0px -10% 0px" });
  ["hero", "trial", "contacts"].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
} else if (bar) {
  bar.classList.add("is-shown");
}
