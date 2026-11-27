(() => {
  "use strict";
  const wallpapers = [
    { id: "wallpaper-01", src: "assets/wallpapers/wallpaper-01.jpg", name: "Fond 01" },
    { id: "wallpaper-02", src: "assets/wallpapers/wallpaper-02.jpg", name: "Fond 02" },
    { id: "wallpaper-03", src: "assets/wallpapers/wallpaper-03.jpg", name: "Fond 03" },
    { id: "wallpaper-04", src: "assets/wallpapers/wallpaper-04.jpg", name: "Fond 04" },
    { id: "wallpaper-05", src: "assets/wallpapers/wallpaper-05.jpg", name: "Fond 05" },
    { id: "wallpaper-06", src: "assets/wallpapers/wallpaper-06.jpg", name: "Fond 06" },
    { id: "tanit-background", src: "assets/tanit-background.jpg", name: "Fond sans logo" }
  ];
  const storageKey = "tanit-wallpaper-v4";
  function init() {
    const settings = document.querySelector("#win-settings .winbody");
    const desktop = document.querySelector(".desktop");
    if (!settings || !desktop || document.getElementById("tanit-wallpaper-picker")) return;

    const section = document.createElement("section");
    section.id = "tanit-wallpaper-picker";
    section.setAttribute("aria-labelledby", "tanit-wallpaper-title");
    const title = document.createElement("h3");
    title.id = "tanit-wallpaper-title";
    title.textContent = "Arrière-plan du bureau";
    const note = document.createElement("p");
    note.className = "wallpaper-note";
    note.textContent = "Choisissez un fond pour cette maquette. Le choix est mémorisé dans ce navigateur.";
    const grid = document.createElement("div");
    grid.className = "wallpaper-grid";
    const reset = document.createElement("button");
    reset.className = "wallpaper-reset";
    reset.type = "button";
    reset.textContent = "Restaurer le fond initial";
    section.append(title, note, grid, reset);

    function applyWallpaper(item, save = true) {
      const imageUrl = new URL(item.src, document.baseURI).href;
      desktop.style.setProperty("background-image", 'linear-gradient(90deg, rgba(3,17,38,.32), rgba(3,17,38,.05) 54%, rgba(3,17,38,.27)), url("' + imageUrl + '")', "important");
      desktop.style.setProperty("background-size", "cover", "important");
      desktop.style.setProperty("background-position", "center", "important");
      grid.querySelectorAll(".wallpaper-choice").forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.wallpaperId === item.id));
      });
      if (save) {
        try { localStorage.setItem(storageKey, item.id); } catch (_) {}
      }
    }

    wallpapers.forEach(item => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "wallpaper-choice";
      button.dataset.wallpaperId = item.id;
      button.setAttribute("aria-label", "Choisir " + item.name);
      button.setAttribute("aria-pressed", "false");
      const preview = document.createElement("img");
      preview.src = item.src;
      preview.alt = "";
      preview.loading = "lazy";
      const label = document.createElement("span");
      label.textContent = item.name;
      button.append(preview, label);
      button.addEventListener("click", () => applyWallpaper(item));
      grid.appendChild(button);
    });

    reset.addEventListener("click", () => {
      const defaultWallpaper = wallpapers.find(item => item.id === "tanit-background");
      applyWallpaper(defaultWallpaper, false);
      try { localStorage.removeItem(storageKey); } catch (_) {}
    });
    settings.appendChild(section);

    let savedId = "";
    try { savedId = localStorage.getItem(storageKey) || ""; } catch (_) {}
    const selected = wallpapers.find(item => item.id === savedId)
      || wallpapers.find(item => item.id === "tanit-background");
    applyWallpaper(selected, false);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
