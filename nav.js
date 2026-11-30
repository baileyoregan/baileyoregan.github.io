// Switches between pages when you click a tab under the name.
// Each page is a <section class="page" data-page="..."> in index.html, and the
// address bar shows which one is open (e.g. baileyoregan.com/#work), so links
// and the back button work. You shouldn't need to edit this.
(function () {
  const pages = [...document.querySelectorAll(".page")];
  const tabs = [...document.querySelectorAll(".tabs a")];
  const indicator = document.querySelector(".tab-indicator");
  const tide = document.getElementById("tide");
  const names = tabs.map((t) => t.dataset.page);
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let current = null;
  let busy = Promise.resolve();

  // "Next: Work →" at the bottom of each page, so it reads like a book.
  pages.forEach((page) => {
    const i = names.indexOf(page.dataset.page);
    if (i < 0 || i >= names.length - 1) return; // none on Contact
    const next = tabs[i + 1];
    const a = document.createElement("a");
    a.className = "next-page";
    a.href = next.getAttribute("href");
    a.innerHTML = '<span class="small-caps">Next</span><strong></strong><em aria-hidden="true">→</em>';
    a.querySelector("strong").textContent = next.lastChild.textContent;
    page.append(a);
  });

  // Slide the oak underline under the open tab.
  const moveIndicator = () => {
    const tab = tabs.find((t) => t.dataset.page === current);
    if (!tab) return;
    indicator.style.width = tab.offsetWidth + "px";
    indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
    // On a phone the tabs scroll sideways; keep the open one in view.
    const box = tab.parentElement;
    if (tab.offsetLeft < box.scrollLeft || tab.offsetLeft + tab.offsetWidth > box.scrollLeft + box.clientWidth) {
      box.scrollTo({ left: tab.offsetLeft - 16, behavior: calm ? "auto" : "smooth" });
    }
  };

  // Jump so the tabs sit at the very top of the screen (they come right after the name).
  const hero = document.getElementById("top");
  const scrollToTabs = () => {
    const html = document.documentElement;
    const was = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, hero.offsetHeight);
    html.style.scrollBehavior = was;
  };

  const show = (name) => {
    pages.forEach((p) => p.classList.toggle("active", p.dataset.page === name));
    tabs.forEach((t) => {
      const on = t.dataset.page === name;
      t.classList.toggle("active", on);
      if (on) t.setAttribute("aria-current", "page");
      else t.removeAttribute("aria-current");
    });
    current = name;
    moveIndicator();
  };

  // A wave washes down over the page, the page changes underneath, and it rolls on.
  const go = async (name, animate) => {
    if (!names.includes(name)) name = names[0];
    if (name === current) return scrollToTabs();
    if (!animate || calm) { show(name); return scrollToTabs(); }
    tide.classList.remove("out");
    tide.classList.add("in");
    await sleep(420);
    show(name);
    scrollToTabs();
    tide.classList.remove("in");
    tide.classList.add("out");
    await sleep(560);
    tide.classList.remove("out");
  };

  const route = (animate) => {
    const name = location.hash.replace("#", "");
    busy = busy.then(() => go(name, animate));
  };

  // First visit: show About under the name and stay at the top.
  if (!names.includes(location.hash.replace("#", ""))) show(names[0]);
  else route(false);

  // Clicking the tab that's already open just brings it back into view.
  tabs.forEach((t) => t.addEventListener("click", (e) => {
    if (t.dataset.page === current) { e.preventDefault(); scrollToTabs(); }
  }));

  // The down arrow on the name page glides down to the tabs.
  document.getElementById("scroll-down").addEventListener("click", () =>
    window.scrollTo({ top: hero.offsetHeight, behavior: calm ? "auto" : "smooth" }));
  document.getElementById("to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }));
  window.addEventListener("hashchange", () => route(true));
  window.addEventListener("resize", moveIndicator);
  if (document.fonts) document.fonts.ready.then(moveIndicator);
})();
