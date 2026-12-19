document.addEventListener("DOMContentLoaded", () => {

    const ringProgress = document.getElementById("ringProgress");
    const backTop = document.getElementById("backTop");

    const CIRCUMFERENCE = 2 * Math.PI * 18;

    // Configure circular progress ring
    if (ringProgress) {
        ringProgress.style.strokeDasharray = CIRCUMFERENCE;
        ringProgress.style.strokeDashoffset = CIRCUMFERENCE;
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
    }

    // Scroll event
    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    // Resize event
    window.addEventListener("resize", updateBackToTop);

    // Back to top button (forced smooth scroll)
    if (backTop) {
        backTop.addEventListener("click", (e) => {
            e.preventDefault();

            const startPosition = window.scrollY;
            const duration = 600; // milliseconds (lower = faster, higher = slower)
            let startTime = null;

            function scrollStep(currentTime) {
                if (!startTime) startTime = currentTime;
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Smooth ease-out curve
                const ease = 1 - Math.pow(1 - progress, 3);

                window.scrollTo(0, startPosition * (1 - ease));

                if (progress < 1) {
                    requestAnimationFrame(scrollStep);
                }
            }

            requestAnimationFrame(scrollStep);
        });
    }

    // Initial update
    updateBackToTop();

});