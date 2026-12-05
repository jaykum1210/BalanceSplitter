
document.addEventListener("DOMContentLoaded", () => {

    const progressBar = document.getElementById("scroll-progress");

    // Update top scroll progress
    function updateScrollProgress() {

        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = documentHeight > 0
            ? Math.min(Math.max(scrollTop / documentHeight, 0), 1)
            : 0;

        // Update top progress bar
        if (progressBar) {
            progressBar.style.width = `${progress * 100}%`;
        }
    }

    // Scroll event
    window.addEventListener("scroll", updateScrollProgress, {
        passive: true
    });

    // Resize event
    window.addEventListener("resize", updateScrollProgress);

    // Initial update
    updateScrollProgress();

});
