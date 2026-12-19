// FOOTER: AUTO YEAR & SMOOTH ANCHOR SCROLL
document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("footerYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    const header = document.querySelector("header, .navbar");
    const getOffset = () => (header ? header.offsetHeight : 0);

    function smoothScrollTo(targetY, duration = 600) {
        const startPosition = window.scrollY;
        const distance = targetY - startPosition;
        let startTime = null;

        function scrollStep(currentTime) {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);

            window.scrollTo(0, startPosition + distance * ease);

            if (progress < 1) {
                requestAnimationFrame(scrollStep);
            }
        }

        requestAnimationFrame(scrollStep);
    }

    document.querySelectorAll('.site-footer a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href");
            if (!targetId || targetId === "#") return;

            if (targetId === "#top") {
                e.preventDefault();
                smoothScrollTo(0, 600);
                return;
            }

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                const targetY =
                    targetEl.getBoundingClientRect().top + window.scrollY - getOffset();
                smoothScrollTo(Math.max(0, targetY), 600);
            }
        });
    });
});