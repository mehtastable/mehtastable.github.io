// Shared site script: theme + background switching.
// To add a theme from the Aether kit: define it in aether.css, then add one line to THEMES.
const THEMES = [
  { id: "midnight", label: "☾ Midnight" },   // default
  { id: "daylight", label: "☀ Daylight" },
  { id: "obsidian", label: "◼ Obsidian" },
];

(function () {
  const root = document.documentElement;
  const btn = document.getElementById("themeBtn");
  const valid = (id) => THEMES.some((t) => t.id === id);
  if (!valid(root.dataset.aetherTheme)) root.dataset.aetherTheme = THEMES[0].id;

  const label = () => {
    const t = THEMES.find((x) => x.id === root.dataset.aetherTheme) || THEMES[0];
    if (btn) btn.textContent = t.label;
  };
  if (btn) btn.addEventListener("click", () => {
    const i = THEMES.findIndex((x) => x.id === root.dataset.aetherTheme);
    root.dataset.aetherTheme = THEMES[(i + 1) % THEMES.length].id;
    try { localStorage.setItem("theme", root.dataset.aetherTheme); } catch (e) {}
    label();
  });
  label();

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
