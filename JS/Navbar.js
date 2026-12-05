// ELEMENTS

const hamburgerButton =
    document.getElementById("hamburger-button");

const menuContent =
    document.getElementById("header-menu-content");

const menuOverlay =
    document.getElementById("menu-overlay");

const headerRightBox =
    document.getElementById("header-right-box");

const visibleActions =
    document.getElementById("header-visible-actions");

const menuFooter =
    document.getElementById("menu-footer");

const originalElements =
    document.getElementById("header-buttons");


// ORIGINAL ELEMENTS

const themeSwitch =
    originalElements.querySelector(".switch");

const loginBox =
    originalElements.querySelector(".header-login-box");

const getStartedBox =
    originalElements.querySelector(".header-get-started-box");


// NAVIGATION LINKS

const menuLinks =
    document.querySelectorAll("#header-nav .nav-links");


// BREAKPOINTS

const TABLET_BREAKPOINT = 1100;
const MOBILE_BREAKPOINT = 650;
const SMALL_MOBILE_BREAKPOINT = 300;

let currentLayout = "";


// OPEN MENU

function openMenu() {

    menuContent.classList.add("active");
    menuOverlay.classList.add("active");
    hamburgerButton.classList.add("active");

    hamburgerButton.setAttribute("aria-expanded", "true");
    hamburgerButton.setAttribute(
        "aria-label",
        "Close navigation menu"
    );

    document.body.style.overflow = "hidden";

}


// CLOSE MENU

function closeMenu() {

    menuContent.classList.remove("active");
    menuOverlay.classList.remove("active");
    hamburgerButton.classList.remove("active");

    hamburgerButton.setAttribute("aria-expanded", "false");
    hamburgerButton.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

    document.body.style.overflow = "";

}


// UPDATE HEADER LAYOUT


function updateHeaderLayout() {

    const width = window.innerWidth;

    let newLayout;

    if (width > TABLET_BREAKPOINT) {
        newLayout = "desktop";
    }
    else if (width > MOBILE_BREAKPOINT) {
        newLayout = "tablet";
    }
    else if (width > SMALL_MOBILE_BREAKPOINT) {
        newLayout = "mobile";
    }
    else {
        newLayout = "small-mobile";
    }

    // Avoid unnecessary DOM movement
    if (newLayout === currentLayout) {
        return;
    }

    currentLayout = newLayout;

    closeMenu();

    // DESKTOP: Everything in header
    if (newLayout === "desktop") {

        headerRightBox.appendChild(themeSwitch);
        headerRightBox.appendChild(loginBox);
        headerRightBox.appendChild(getStartedBox);

    }

    // TABLET: Everything inside hamburger
    else if (newLayout === "tablet") {

        menuFooter.appendChild(themeSwitch);
        menuFooter.appendChild(loginBox);
        menuFooter.appendChild(getStartedBox);

    }

    // MOBILE: Login visible, remaining actions in hamburger
    else if (newLayout === "mobile") {

        // visibleActions.appendChild(loginBox);

        menuFooter.appendChild(themeSwitch);
        menuFooter.appendChild(loginBox);

        menuFooter.appendChild(getStartedBox);

    }

    // SMALL MOBILE: Only logo icon and hamburger visible
    else {

        menuFooter.appendChild(themeSwitch);
        menuFooter.appendChild(loginBox);
        menuFooter.appendChild(getStartedBox);

    }

}


// HAMBURGER CLICK

hamburgerButton.addEventListener("click", function () {

    const isOpen =
        menuContent.classList.contains("active");

    if (isOpen) {

        closeMenu();

    } else {

        openMenu();

    }

});


// CLOSE WHEN CLICKING OVERLAY

menuOverlay.addEventListener("click", closeMenu);


// CLOSE WHEN CLICKING NAVIGATION LINKS

menuLinks.forEach(function (link) {

    link.addEventListener("click", closeMenu);

});


// CLOSE AFTER LOGIN OR GET STARTED CLICK

document.querySelectorAll(
    ".header-login-button, .header-get-started-button"
).forEach(function (button) {

    button.addEventListener("click", closeMenu);

});


// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeMenu();

    }

});


// UPDATE LAYOUT ON WINDOW RESIZE

window.addEventListener("resize", updateHeaderLayout);


// INITIALIZE HEADER

updateHeaderLayout();
