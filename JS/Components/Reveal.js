// SCROLL DIRECTION DETECTION
let lastScrollY = window.scrollY;
let scrollDirection = "down";

window.addEventListener(
    "scroll",
    () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY > lastScrollY) {
            scrollDirection = "down";
        } else if (currentScrollY < lastScrollY) {
            scrollDirection = "up";
        }

        lastScrollY = currentScrollY;
    },
    { passive: true }
);

// SCROLL REVEAL ANIMATIONS
document.addEventListener("DOMContentLoaded", () => {

    const revealElements = document.querySelectorAll(".scroll-reveal");

    // Show everything if Intersection Observer is unsupported
    if (!("IntersectionObserver" in window)) {
        revealElements.forEach((element) => {
            element.classList.add("active");
        });
        return;
    }

    // Respect reduced-motion preferences
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        revealElements.forEach((element) => {
            element.classList.add("active");
        });
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {
                const element = entry.target;

                if (entry.isIntersecting) {
                    // Apply direction only to directional elements
                    if (
                        element.classList.contains(
                            "scroll-reveal-directional"
                        )
                    ) {
                        element.dataset.direction = scrollDirection;
                    }
                    element.classList.add("active");
                } else {
                    // Reset so it can animate again on re-entry
                    element.classList.remove("active");
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -30px 0px"
        }
    );

    revealElements.forEach((element) => {
        observer.observe(element);
    });
});