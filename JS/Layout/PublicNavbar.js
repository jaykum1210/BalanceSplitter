// ELEMENTS
const hamburgerButton = document.getElementById("hamburger-button");
const menuContent = document.getElementById("header-menu-content");
const menuOverlay = document.getElementById("menu-overlay");
const headerRightBox = document.getElementById("header-right-box");
const menuFooter = document.getElementById("menu-footer");
const originalElements = document.getElementById("header-buttons");

// ORIGINAL ELEMENTS
const themeSwitch = originalElements.querySelector(".switch");
const themeCheckbox = originalElements.querySelector(".switch__input");
const loginBox = originalElements.querySelector(".header-login-box");
const getStartedBox = originalElements.querySelector(".header-get-started-box");

// THEME STYLESHEET
const themeStylesheet = document.getElementById("theme-stylesheet");
const LIGHT_THEME_PATH = "/CSS/Colors.css/LightTheme.css";
const DARK_THEME_PATH = "/CSS/Colors.css/DarkTheme.css";

// NAVIGATION LINKS
const menuLinks = document.querySelectorAll("#header-nav .nav-links");

// BREAKPOINT (Matches Navbar.css)
const MOBILE_LAYOUT_BREAKPOINT = 1024;
let currentLayout = "";

// APPLY THEME
function applyTheme(isDark) {
    if (themeStylesheet) {
        themeStylesheet.setAttribute("href", isDark ? DARK_THEME_PATH : LIGHT_THEME_PATH);
    }

    if (themeCheckbox) {
        themeCheckbox.checked = isDark;
    }

    localStorage.setItem("bs-theme", isDark ? "dark" : "light");
}

// LOAD SAVED THEME
function initTheme() {
    const savedTheme = localStorage.getItem("bs-theme");
    const isDark = savedTheme === "dark";
    applyTheme(isDark);
}

// OPEN MENU
function openMenu() {
    menuContent.classList.add("active");
    menuOverlay.classList.add("active");
    hamburgerButton.classList.add("active");

    hamburgerButton.setAttribute("aria-expanded", "true");
    hamburgerButton.setAttribute("aria-label", "Close navigation menu");
    document.body.style.overflow = "hidden";
}

// CLOSE MENU
function closeMenu() {
    menuContent.classList.remove("active");
    menuOverlay.classList.remove("active");
    hamburgerButton.classList.remove("active");

    hamburgerButton.setAttribute("aria-expanded", "false");
    hamburgerButton.setAttribute("aria-label", "Open navigation menu");
    document.body.style.overflow = "";
}

// UPDATE HEADER LAYOUT
function updateHeaderLayout() {
    const newLayout = window.innerWidth > MOBILE_LAYOUT_BREAKPOINT ? "desktop" : "mobile";

    if (newLayout === currentLayout) {
        return;
    }

    currentLayout = newLayout;
    closeMenu();

    const target = newLayout === "desktop" ? headerRightBox : menuFooter;
    target.appendChild(themeSwitch);
    target.appendChild(loginBox);
    target.appendChild(getStartedBox);
}

// THEME TOGGLE EVENT
if (themeCheckbox) {
    themeCheckbox.addEventListener("change", function () {
        applyTheme(themeCheckbox.checked);
    });
}

// HAMBURGER CLICK
hamburgerButton.addEventListener("click", function () {
    const isOpen = menuContent.classList.contains("active");
    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }
});

// CLOSE ON OVERLAY CLICK
menuOverlay.addEventListener("click", closeMenu);

// CLOSE ON NAV LINK CLICK
menuLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
});

// CLOSE ON ACTION CLICK
document.querySelectorAll(".header-login-button, .header-get-started-button").forEach(function (button) {
    button.addEventListener("click", closeMenu);
});

// CLOSE ON ESCAPE KEY
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});

// UPDATE ON RESIZE
window.addEventListener("resize", updateHeaderLayout);

// INITIALIZE
initTheme();
updateHeaderLayout();