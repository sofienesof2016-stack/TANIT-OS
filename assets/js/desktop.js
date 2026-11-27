"use strict";

const ids = ["files", "settings", "ai", "about", "browser"];
const themeStorageKey = "tanit-theme-v1";
const tasksStorageKey = "tanit-demo-tasks-v1";
const customTasksStorageKey = "tanit-custom-tasks-v1";
const maxCustomTasks = 50;
let lastAppFocus = null;
const appSearchTargets = [
  { id: "files", terms: ["fichiers", "files", "documents", "الملفات", "المستندات"] },
  { id: "settings", terms: ["paramètres", "parametres", "settings", "الإعدادات", "الضبط"] },
  { id: "ai", terms: ["tanit ai", "assistant", "assistante", "ai", "المساعد", "ذكاء"] },
  { id: "browser", terms: ["navigateur", "browser", "web", "الويب", "المتصفح"] },
  { id: "about", terms: ["à propos", "a propos", "about", "tanit os", "حول", "عن"] }
];

function closeApps(focusTarget = null, restoreFocus = true) {
  const target = focusTarget && !focusTarget.closest(".window") ? focusTarget : lastAppFocus;
  ids.forEach(name => {
    const windowElement = document.getElementById("win-" + name);
    if (!windowElement) return;
    windowElement.classList.remove("show");
    windowElement.setAttribute("aria-hidden", "true");
  });
  if (restoreFocus && target && target.isConnected) target.focus();
  lastAppFocus = null;
}

function openApp(name) {
  const windowElement = document.getElementById("win-" + name);
  if (!windowElement || !ids.includes(name)) return;
  const returnTarget = document.activeElement;
  closeApps(null, false);
  lastAppFocus = returnTarget;
  toggleWidgets(false);
  closePowerMenu();
  windowElement.classList.add("show");
  windowElement.setAttribute("aria-hidden", "false");
  const closeButton = windowElement.querySelector(".close");
  if (closeButton) closeButton.focus();
}

function tick() {
  const clock = document.getElementById("clock");
  if (!clock) return;
  const now = new Date();
  clock.textContent = new Intl.DateTimeFormat(window.tanitLocale || "fr-FR", {
    hour: "2-digit", minute: "2-digit"
  }).format(now);
  clock.dateTime = now.toISOString();
  renderCalendar(now);
}

function renderCalendar(now = new Date()) {
  const monthTitle = document.getElementById("calendar-month");
  const grid = document.getElementById("calendar-grid");
  if (!monthTitle || !grid) return;

  const locale = window.tanitLocale || "fr-FR";
  const year = now.getFullYear();
  const month = now.getMonth();
  const weekStart = locale === "en-US" ? 0 : 1;
  const firstOfMonth = new Date(year, month, 1, 12);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = (firstOfMonth.getDay() - weekStart + 7) % 7;
  monthTitle.textContent = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(firstOfMonth);

  const fragment = document.createDocumentFragment();
  for (let index = 0; index < 7; index += 1) {
    const weekday = document.createElement("span");
    const date = new Date(2024, 0, 1 + ((weekStart + index) % 7), 12);
    weekday.className = "weekday";
    weekday.setAttribute("role", "columnheader");
    weekday.textContent = new Intl.DateTimeFormat(locale, { weekday: "short" }).format(date);
    fragment.appendChild(weekday);
  }
  for (let blank = 0; blank < offset; blank += 1) {
    const empty = document.createElement("span");
    empty.className = "calendar-empty";
    empty.setAttribute("aria-hidden", "true");
    fragment.appendChild(empty);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day, 12);
    const cell = document.createElement("time");
    cell.dateTime = date.toISOString().slice(0, 10);
    cell.textContent = String(day);
    cell.setAttribute("role", "gridcell");
    cell.setAttribute("aria-label", new Intl.DateTimeFormat(locale, {
      dateStyle: "full"
    }).format(date));
    if (day === now.getDate()) {
      cell.className = "today";
      cell.setAttribute("aria-current", "date");
    }
    fragment.appendChild(cell);
  }
  grid.replaceChildren(fragment);
  grid.setAttribute("aria-label", monthTitle.textContent);
}

function toggleWidgets(forceOpen) {
  const panel = document.getElementById("dashboard-widgets");
  const button = document.getElementById("widgets-toggle");
  if (!panel || !button) return;
  const isOpen = typeof forceOpen === "boolean" ? forceOpen : !panel.classList.contains("is-open");
  panel.classList.toggle("is-open", isOpen);
  panel.setAttribute("aria-hidden", String(!isOpen));
  button.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) closePowerMenu();
}

function setTheme(theme, save = true) {
  const isLight = theme === "light";
  document.body.classList.toggle("light", isLight);
  const nightToggle = document.getElementById("theme-toggle");
  if (nightToggle) nightToggle.setAttribute("aria-pressed", String(!isLight));
  if (save) {
    try { localStorage.setItem(themeStorageKey, isLight ? "light" : "dark"); } catch (_) {}
  }
}

function closePowerMenu() {
  const menu = document.getElementById("power-menu");
  const button = document.getElementById("power-toggle");
  if (!menu || !button) return;
  menu.hidden = true;
  button.setAttribute("aria-expanded", "false");
}

function normalizeSearch(value) {
  return value.trim().toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function searchLocalApps(event) {
  event.preventDefault();
  const input = document.getElementById("app-search-input");
  const status = document.getElementById("app-search-status");
  if (!input || !status) return;
  const query = normalizeSearch(input.value);
  if (!query) {
    status.textContent = window.tanitTranslate ? window.tanitTranslate("Saisissez le nom d’une application.") : "Saisissez le nom d’une application.";
    return;
  }
  const target = appSearchTargets.find(app => app.terms.some(term => normalizeSearch(term) === query));
  if (target) {
    status.textContent = "";
    input.value = "";
    openApp(target.id);
    return;
  }
  status.textContent = window.tanitTranslate ? window.tanitTranslate("Aucune application TANIT correspondante.") : "Aucune application TANIT correspondante.";
}

function loadDemoTasks() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(tasksStorageKey) || "{}"); } catch (_) {}
  document.querySelectorAll("[data-task]").forEach(input => {
    input.checked = saved[input.dataset.task] === true;
    input.addEventListener("change", () => {
      const state = {};
      document.querySelectorAll("[data-task]").forEach(task => { state[task.dataset.task] = task.checked; });
      try { localStorage.setItem(tasksStorageKey, JSON.stringify(state)); } catch (_) {}
    });
  });
  loadCustomTasks();
}

function readCustomTasks() {
  try {
    const value = JSON.parse(localStorage.getItem(customTasksStorageKey) || "[]");
    if (!Array.isArray(value)) return [];
    return value.filter(task => task && typeof task.id === "string" && typeof task.text === "string")
      .slice(0, maxCustomTasks)
      .map(task => ({ id: task.id, text: task.text.slice(0, 120), done: task.done === true }));
  } catch (_) { return []; }
}

function saveCustomTasks(tasks) {
  try { localStorage.setItem(customTasksStorageKey, JSON.stringify(tasks)); } catch (_) {}
}

function loadCustomTasks() {
  const list = document.getElementById("task-list");
  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");
  const status = document.getElementById("task-status");
  if (!list || !form || !input || !status) return;

  let tasks = readCustomTasks();
  const announce = message => { status.textContent = message; };

  function render() {
    list.querySelectorAll("[data-custom-task-row]").forEach(row => row.remove());
    const fragment = document.createDocumentFragment();
    tasks.forEach(task => {
      const row = document.createElement("div");
      row.className = "custom-task-row";
      row.dataset.customTaskRow = "";
      const label = document.createElement("label");
      label.className = "task custom-task-label";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.done;
      checkbox.addEventListener("change", () => {
        task.done = checkbox.checked;
        saveCustomTasks(tasks);
      });
      const text = document.createElement("span");
      text.textContent = task.text;
      text.dataset.noTranslate = "";
      label.append(checkbox, text);

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "task-remove";
      remove.textContent = "×";
      remove.setAttribute("aria-label", "Supprimer");
      remove.addEventListener("click", () => {
        tasks = tasks.filter(item => item.id !== task.id);
        saveCustomTasks(tasks);
        render();
        announce("Tâche supprimée.");
      });
      row.append(label, remove);
      fragment.appendChild(row);
    });
    list.appendChild(fragment);
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const text = input.value.trim().slice(0, 120);
    if (!text) { input.focus(); return; }
    if (tasks.length >= maxCustomTasks) { announce("La limite de tâches est atteinte."); return; }
    tasks.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), text, done: false });
    saveCustomTasks(tasks);
    input.value = "";
    render();
    announce("Tâche ajoutée.");
    input.focus();
  });
  render();
}

document.getElementById("ask").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.getElementById("question");
  const chatlog = document.getElementById("chatlog");
  const value = input.value.trim();
  if (!value) return;
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  const reply = {
    fr: "Message reçu dans la maquette : « " + value + " ». Aucun moteur d’IA n’est connecté.",
    en: "Demo message received: “" + value + "”. No AI engine is connected.",
    ar: "وصلت رسالتك إلى النموذج: «" + value + "». لا يوجد محرك ذكاء اصطناعي متصل."
  };
  bubble.textContent = reply[document.documentElement.lang] || reply.fr;
  chatlog.appendChild(bubble);
  input.value = "";
  chatlog.scrollTop = chatlog.scrollHeight;
});

document.getElementById("app-search").addEventListener("submit", searchLocalApps);
document.getElementById("settings-language-focus").addEventListener("click", () => {
  document.getElementById("language-select").focus();
});
document.getElementById("theme-toggle").addEventListener("click", () => {
  setTheme(document.body.classList.contains("light") ? "dark" : "light");
});
document.getElementById("settings-theme-toggle").addEventListener("click", () => {
  setTheme(document.body.classList.contains("light") ? "dark" : "light");
});
document.getElementById("power-toggle").addEventListener("click", () => {
  const menu = document.getElementById("power-menu");
  const button = document.getElementById("power-toggle");
  menu.hidden = !menu.hidden;
  button.setAttribute("aria-expanded", String(!menu.hidden));
});
document.getElementById("restart-demo").addEventListener("click", () => location.reload());
document.getElementById("shutdown-demo").addEventListener("click", () => {
  closePowerMenu();
  document.getElementById("shutdown-screen").hidden = false;
  document.getElementById("wake-demo").focus();
});
document.getElementById("wake-demo").addEventListener("click", () => {
  document.getElementById("shutdown-screen").hidden = true;
  document.getElementById("power-toggle").focus();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeApps();
    toggleWidgets(false);
    closePowerMenu();
  }
  if (event.key === "Tab") {
    const activeWindow = document.querySelector(".window.show");
    if (!activeWindow) return;
    const focusable = [...activeWindow.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')]
      .filter(element => element.getClientRects().length > 0);
    if (!focusable.length) { event.preventDefault(); activeWindow.focus(); return; }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !activeWindow.contains(document.activeElement))) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !activeWindow.contains(document.activeElement))) {
      event.preventDefault(); first.focus();
    }
  }
});

document.querySelectorAll(".window").forEach(windowElement => windowElement.setAttribute("aria-hidden", "true"));

let savedTheme = "dark";
try { savedTheme = localStorage.getItem(themeStorageKey) || "dark"; } catch (_) {}
setTheme(savedTheme, false);
loadDemoTasks();
tick();
setInterval(tick, 15000);
