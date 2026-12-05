
document.addEventListener("DOMContentLoaded", () => {

    const ringProgress = document.getElementById("ringProgress");
    const backTop = document.getElementById("backTop");
    const footer = document.getElementById("footer");

    const CIRCUMFERENCE = 2 * Math.PI * 18;

    // Configure circular progress ring
    if (ringProgress) {
        ringProgress.style.strokeDasharray = CIRCUMFERENCE;
        ringProgress.style.strokeDashoffset = CIRCUMFERENCE;
    }

    // Check footer overlap
    function checkFooterOverlap() {
        if (!footer || !backTop) return;

        const footerRect = footer.getBoundingClientRect();
        const buttonRect = backTop.getBoundingClientRect();

        const isOverlapping =
            footerRect.top < buttonRect.bottom &&
            footerRect.bottom > buttonRect.top &&
            footerRect.left < buttonRect.right &&
            footerRect.right > buttonRect.left;

        backTop.classList.toggle("overlap-footer", isOverlapping);
    }

    // Update circular progress and button visibility
    function updateBackToTop() {

        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = documentHeight > 0
            ? Math.min(Math.max(scrollTop / documentHeight, 0), 1)
            : 0;

        // Circular progress ring
        if (ringProgress) {
            ringProgress.style.strokeDashoffset =
                CIRCUMFERENCE * (1 - progress);
        }

        // Show button after 400px
        if (backTop) {
            backTop.classList.toggle("visible", scrollTop > 400);
        }

        // Footer overlap
        checkFooterOverlap();
    }

    // Scroll event
    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    // Resize event
    window.addEventListener("resize", updateBackToTop);

    // Back to top button
    if (backTop) {
        backTop.addEventListener("click", () => {

            const prefersReducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });

        });
    }

    // Initial update
    updateBackToTop();

});
