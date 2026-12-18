// JS/Components/Reveal.js
document.addEventListener("DOMContentLoaded", () => {
    const revealElements = Array.from(document.querySelectorAll(".scroll-reveal"));

    if (!revealElements.length) return;

    const revealElement = (el) => {
        el.classList.add("active");
    };

    // Immediate check for elements already in or above the viewport
    const checkInView = () => {
        const triggerBottom = window.innerHeight * 0.92;
        revealElements.forEach((el) => {
            if (el.classList.contains("active")) return;
            const rect = el.getBoundingClientRect();
            if (rect.top <= triggerBottom) {
                revealElement(el);
            }
        });
    };

    // Primary trigger using IntersectionObserver
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        revealElement(entry.target);
                        obs.unobserve(entry.target); // Reveal once; stay visible on scroll up
                    }
                });
            },
            {
                threshold: 0.01,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach((el) => observer.observe(el));
    }

    // Fallback scroll listener so elements never stay stuck hidden
    let ticking = false;
    window.addEventListener(
        "scroll",
        () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    checkInView();
                    ticking = false;
                });
                ticking = true;
            }
        },
        { passive: true }
    );

    // Run once on initial page load
    checkInView();
});