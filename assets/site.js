// Shared site script: appearance (Aether Atmospheres) + filters.
// Themes and backgrounds come from assets/atmospheres/aether-atmospheres.css.
// To add one from a future kit version, add it to the lists below.

const THEMES = [
  // id, label, recommended background (from the Atmospheres README)
  { id: "midnight",      label: "Midnight",      bg: "deep-space" },   // default
  { id: "nebula",        label: "Nebula",        bg: "cosmic-web" },
  { id: "event-horizon", label: "Event Horizon", bg: "event-horizon" },
  { id: "quantum",       label: "Quantum",       bg: "quantum-field" },
  { id: "celestial",     label: "Celestial",     bg: "orbits" },
  { id: "velocity",      label: "Velocity",      bg: "race-dynamics" },
  { id: "solar",         label: "Solar (light)",    bg: "scientific-grid" },
  { id: "daylight",      label: "Daylight (light)", bg: "scientific-grid" },
  { id: "obsidian",      label: "Obsidian",      bg: "solid" },
];

const BACKGROUNDS = [
  { id: "recommended", label: "Match theme" },
  { group: "Patterns" },
  { id: "solid", label: "Solid" },
  { id: "deep-space", label: "Deep Space" },
  { id: "orbits", label: "Orbital Mechanics" },
  { id: "quantum-field", label: "Quantum Field" },
  { id: "event-horizon", label: "Event Horizon" },
  { id: "scientific-grid", label: "Scientific Grid" },
  { id: "telemetry-grid", label: "Telemetry Grid" },
  { group: "Artwork" },
  { id: "cosmic-web", label: "Cosmic Web" },
  { id: "spacetime", label: "Spacetime" },
  { id: "galactic-spiral", label: "Galactic Spiral" },
  { id: "stellar-cartography", label: "Stellar Scatter" },
  { id: "spectral-analysis", label: "Spectral Analysis" },
  { id: "latent-space", label: "Latent Space" },
  { id: "neural-topology", label: "Neural Topology" },
  { id: "tensor-field", label: "Tensor Field" },
  { id: "phase-space", label: "Phase Space · Lorenz" },
  { id: "phase-portrait", label: "Phase Portrait · Pendulum" },
  { id: "race-dynamics", label: "Race Dynamics" },
  { id: "aerodynamic-flow", label: "Aerodynamic Flow" },
];

// "Full" is left out on purpose: the kit reserves it for wallpaper, not reading.
const INTENSITIES = [
  { id: "subtle", label: "Subtle" },
  { id: "balanced", label: "Balanced" },   // default
  { id: "immersive", label: "Immersive" },
];

const DEFAULTS = { theme: "midnight", background: "recommended", intensity: "balanced" };

(function () {
  const root = document.documentElement;
  const d = root.dataset;

  let state = { ...DEFAULTS };
  try { state = { ...DEFAULTS, ...JSON.parse(localStorage.getItem("appearance") || "{}") }; } catch (e) {}
  if (!THEMES.some((t) => t.id === state.theme)) state.theme = DEFAULTS.theme;

  function apply() {
    const theme = THEMES.find((t) => t.id === state.theme) || THEMES[0];
    d.aetherTheme = theme.id;            // core Aether tokens (midnight/daylight/obsidian)
    d.atmosphereTheme = theme.id;        // Atmospheres palettes (all nine)
    d.atmosphereBackground = state.background === "recommended" ? theme.bg : state.background;
    d.atmosphereIntensity = state.intensity;
    try { localStorage.setItem("appearance", JSON.stringify(state)); } catch (e) {}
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

  themeSel && themeSel.addEventListener("change", () => { state.theme = themeSel.value; apply(); });
  bgSel && bgSel.addEventListener("change", () => { state.background = bgSel.value; apply(); });
  intSel && intSel.addEventListener("change", () => { state.intensity = intSel.value; apply(); });

  const reset = document.getElementById("appearanceReset");
  reset && reset.addEventListener("click", () => {
    state = { ...DEFAULTS };
    themeSel.value = state.theme; bgSel.value = state.background; intSel.value = state.intensity;
    apply();
  });

  // Open/close the panel
  const btn = document.getElementById("appearanceBtn");
  const panel = document.getElementById("appearancePanel");
  const setOpen = (open) => { if (!panel) return; panel.hidden = !open; btn.setAttribute("aria-expanded", open); };
  btn && btn.addEventListener("click", (e) => { e.stopPropagation(); setOpen(panel.hidden); });
  document.addEventListener("click", (e) => { if (panel && !panel.hidden && !panel.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { setOpen(false); btn && btn.focus(); } });

  apply();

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
