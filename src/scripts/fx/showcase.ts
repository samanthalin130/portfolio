// Behaviour for the case study desktop showcase (data-showcase).
// A tablist over a browser frame: clicking or arrowing to a tab swaps the
// screen, the frame's URL line and the caption. No-ops when the markup is
// absent, so the homepage and the short project layout are unaffected.
document.querySelectorAll<HTMLElement>("[data-showcase]").forEach((root) => {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-tab]"));
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-panel]"));
  const urlEl = root.querySelector<HTMLElement>("[data-showcase-url]");
  const capEl = root.querySelector<HTMLElement>("[data-showcase-caption]");

  if (!tabs.length) return;

  let selected = 0;
  const select = (next: number, focus = false) => {
    const i = (next + tabs.length) % tabs.length;
    selected = i;
    tabs.forEach((t, n) => {
      const on = n === i;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach((pn, n) => {
      const on = n === i;
      pn.classList.toggle("is-active", on);
      pn.hidden = !on;
    });
    const tab = tabs[i];
    if (urlEl) urlEl.textContent = tab.dataset.url ?? "";
    if (capEl) capEl.textContent = tab.dataset.caption ?? "";
    if (focus) tab.focus();
  };

  const arrows = root.querySelector<HTMLElement>("[data-showcase-arrows]");
  if (arrows) arrows.hidden = tabs.length < 2;
  root.querySelector("[data-showcase-prev]")?.addEventListener("click", () => select(selected - 1));
  root.querySelector("[data-showcase-next]")?.addEventListener("click", () => select(selected + 1));

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(i));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); select(i + 1, true); }
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); select(i - 1, true); }
      else if (e.key === "Home") { e.preventDefault(); select(0, true); }
      else if (e.key === "End") { e.preventDefault(); select(tabs.length - 1, true); }
    });
  });
});

export {};
