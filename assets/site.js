// Shared site script: appearance (Aether Atmospheres) + filters.

// Themes, backgrounds and intensities come from assets/atmospheres/catalog.js,
// which tools/sync_aether.py generates from the Aether kit. Don't edit lists here:
// update the kit, then run  python3 tools/sync_aether.py
const CAT = window.AETHER_CATALOG || {};
const THEMES = CAT.themes || [{ id: "midnight", label: "Midnight", bg: "deep-space" }];
const SITE = window.SITE_CONFIG || {};
const BACKGROUNDS = (CAT.backgrounds || [{ id: "recommended", label: "Match theme" }]).slice();
BACKGROUNDS.splice(1, 0, { id: "random", label: "Random each visit" });
const INTENSITIES = CAT.intensities || [{ id: "balanced", label: "Balanced" }];
const DEFAULTS = Object.assign({ theme: "midnight", background: "recommended", intensity: "balanced" },
  CAT.defaults || {}, SITE.defaultBackground ? { background: SITE.defaultBackground } : {});

(function () {
  const root = document.documentElement;
  const d = root.dataset;

  let state = { ...DEFAULTS };
  try { state = { ...DEFAULTS, ...JSON.parse(localStorage.getItem("appearance") || "{}") }; } catch (e) {}
  if (!THEMES.some((t) => t.id === state.theme)) state.theme = DEFAULTS.theme;
  if (!BACKGROUNDS.some((b) => b.id === state.background)) state.background = DEFAULTS.background;
  if (!INTENSITIES.some((i) => i.id === state.intensity)) state.intensity = DEFAULTS.intensity;

  function apply(save, reshuffle) {
    const theme = THEMES.find((t) => t.id === state.theme) || THEMES[0];
    d.aetherTheme = theme.id;            // core Aether tokens (midnight/daylight/obsidian)
    d.atmosphereTheme = theme.id;        // Atmospheres palettes
    d.atmosphereBackground = window.aetherResolveBackground
      ? window.aetherResolveBackground(state.background, theme, reshuffle)
      : (state.background === "recommended" || state.background === "random" ? theme.bg : state.background);
    d.atmosphereIntensity = state.intensity;
    // Only remember choices the visitor actually made, so changing site-config.js
    // later still reaches everyone who never touched the menu.
    if (save) try { localStorage.setItem("appearance", JSON.stringify(state)); } catch (e) {}
  }

  function fill(select, items, value) {
    if (!select) return;
    let parent = select;
    items.forEach((it) => {
      if (it.group) { parent = document.createElement("optgroup"); parent.label = it.group; select.appendChild(parent); return; }
      const o = new Option(it.label, it.id, false, it.id === value);
      parent.appendChild(o);
    });
    select.value = value;
  }

  const themeSel = document.getElementById("themeSelect");
  const bgSel = document.getElementById("bgSelect");
  const intSel = document.getElementById("intensitySelect");
  fill(themeSel, THEMES, state.theme);
  fill(bgSel, BACKGROUNDS, state.background);
  fill(intSel, INTENSITIES, state.intensity);

  themeSel && themeSel.addEventListener("change", () => { state.theme = themeSel.value; apply(true); });
  // Choosing "Random each visit" from the menu draws a new one right away.
  bgSel && bgSel.addEventListener("change", () => { state.background = bgSel.value; apply(true, state.background === "random"); });
  intSel && intSel.addEventListener("change", () => { state.intensity = intSel.value; apply(true); });

  const reset = document.getElementById("appearanceReset");
  reset && reset.addEventListener("click", () => {
    state = { ...DEFAULTS };
    themeSel.value = state.theme; bgSel.value = state.background; intSel.value = state.intensity;
    try { localStorage.removeItem("appearance"); } catch (e) {}
    apply(false);
  });

  // Open/close the panel
  const btn = document.getElementById("appearanceBtn");
  const panel = document.getElementById("appearancePanel");
  const setOpen = (open) => { if (!panel) return; panel.hidden = !open; btn.setAttribute("aria-expanded", open); };
  btn && btn.addEventListener("click", (e) => { e.stopPropagation(); setOpen(panel.hidden); });
  document.addEventListener("click", (e) => { if (panel && !panel.hidden && !panel.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { setOpen(false); btn && btn.focus(); } });

  apply(false);

  const yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  // Filter chips on listing pages: <button data-filter="tag"> and cards with data-tags="a b"
  document.querySelectorAll(".filters button").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll(".filters button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      const f = b.dataset.filter;
      document.querySelectorAll("[data-tags]").forEach((c) => {
        c.hidden = f !== "all" && !c.dataset.tags.split(" ").includes(f);
      });
    });
  });
})();
