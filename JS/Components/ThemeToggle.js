const LIGHT_THEME = "/CSS/Colors.css/LightTheme.css";
const DARK_THEME = "/CSS/Colors.css/DarkTheme.css";

function getThemeLink() {
    return document.getElementById("theme-stylesheet");
}

function syncToggles(isDark) {
    document.querySelectorAll(".switch__input").forEach((toggle) => {
        toggle.checked = isDark;
    });
}

function applyTheme(isDark) {
    const themeLink = getThemeLink();
    if (!themeLink) {
        console.error("ThemeToggle: #theme-stylesheet link tag not found.");
        return;
    }

    const theme = isDark ? "dark" : "light";
    themeLink.setAttribute("href", isDark ? DARK_THEME : LIGHT_THEME);
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
    syncToggles(isDark);
    localStorage.setItem("bs-theme", theme);
}

// Listen on document so cloned/moved navbar toggles also work
document.addEventListener("change", (e) => {
    if (e.target && e.target.classList.contains("switch__input")) {
        applyTheme(e.target.checked);
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("bs-theme");
    applyTheme(savedTheme === "dark");
});