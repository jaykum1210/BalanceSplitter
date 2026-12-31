(() => {
    document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const from = (params.get("from") || params.get("mode") || "login").toLowerCase();
    const backLink = document.getElementById("backLink");
    const userEmailEl = document.getElementById("userEmail");

    // Set dynamic back link based on where the user came from
    if (backLink) {
        if (from === "signup") {
            backLink.href = "/Html/Auth/Auth.html?mode=signup";
            backLink.textContent = "Back to Sign up";
        } else {
            backLink.href = "/Html/Auth/Auth.html?mode=login";
            backLink.textContent = "Back to Login";
        }
    }

    // Optional: display email from query param (?email=...)
    const emailParam = params.get("email");
    if (userEmailEl && emailParam) {
        userEmailEl.textContent = emailParam;
    }

    // ...keep your existing OTP input, verify, and resend timer logic here
});
    // 1. Live sync if theme changes in another tab (LandingPage / Auth.html)
    const applyTheme = (theme) => {
        const resolvedTheme = theme === "dark" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", resolvedTheme);
        const themeLink = document.getElementById("theme-stylesheet");
        if (themeLink) {
            themeLink.href =
                resolvedTheme === "dark"
                    ? "/CSS/Themes/DarkTheme.css"
                    : "/CSS/Themes/LightTheme.css";
        }
    };

    window.addEventListener("storage", (e) => {
        if (e.key === "bs-theme" && (e.newValue === "light" || e.newValue === "dark")) {
            applyTheme(e.newValue);
        }
    });

    // 2. Masked email from URL (?email=...)
    const rawEmail = new URLSearchParams(window.location.search).get("email");
    const userEmailEl = document.getElementById("userEmail");

    const maskEmail = (email) => {
        const [local, domain] = email.split("@");
        if (!local || !domain) return email;
        const shown = local.slice(0, Math.min(2, local.length));
        return `${shown}${"*".repeat(Math.max(2, local.length - shown.length))}@${domain}`;
    };

    if (rawEmail && userEmailEl) {
        userEmailEl.textContent = maskEmail(rawEmail);
    }

    // 3. OTP input logic (manual submit only — no auto-verify)
    const inputs = Array.from(document.querySelectorAll(".otp-input"));
    const otpRow = document.getElementById("otpRow");
    const form = document.getElementById("otpForm");
    const verifyBtn = document.getElementById("verifyBtn");
    const statusEl = document.getElementById("status");
    let isSubmitting = false;

    const getCode = () => inputs.map((el) => el.value).join("");

    const setStatus = (msg, type = "") => {
        if (!statusEl) return;
        statusEl.textContent = msg;
        statusEl.className = `status ${type}`.trim();
    };

    const syncUI = () => {
        inputs.forEach((el) => {
            el.classList.toggle("filled", el.value !== "");
            el.classList.remove("error");
        });
        if (verifyBtn) {
            verifyBtn.disabled = isSubmitting || getCode().length !== 6;
        }
    };

    const submitCode = async () => {
        const code = getCode();
        if (code.length !== 6 || isSubmitting) return;

        isSubmitting = true;
        if (verifyBtn) {
            verifyBtn.disabled = true;
            verifyBtn.innerHTML = '<span class="spinner" aria-hidden="true"></span> Verifying...';
        }
        setStatus("");

        try {
            // Connect to your Spring Boot endpoint here:
            // const res = await fetch("/api/auth/verify-email", {
            //     method: "POST",
            //     credentials: "include",
            //     headers: { "Content-Type": "application/json" },
            //     body: JSON.stringify({ email: rawEmail, otp: code })
            // });
            // if (!res.ok) throw new Error("Invalid or expired code.");

            await new Promise((r) => setTimeout(r, 750));
            if (code === "000000") throw new Error("Invalid or expired code. Please try again.");

            setStatus("Email verified. Redirecting...", "success");
            setTimeout(() => {
                window.location.href = "onboarding.html";
            }, 550);
        } catch (err) {
            isSubmitting = false;
            inputs.forEach((el) => el.classList.add("error"));
            if (otpRow) {
                otpRow.classList.remove("shake");
                void otpRow.offsetWidth;
                otpRow.classList.add("shake");
            }
            setStatus(err.message || "Verification failed.", "error");
            if (verifyBtn) {
                verifyBtn.textContent = "Verify";
                verifyBtn.disabled = false;
            }
            inputs[0]?.focus();
            inputs[0]?.select();
        }
    };

    inputs.forEach((input, idx) => {
        input.addEventListener("input", (e) => {
            const digit = e.target.value.replace(/\D/g, "").slice(-1);
            e.target.value = digit;
            setStatus("");
            syncUI();

            if (digit && idx < inputs.length - 1) {
                inputs[idx + 1].focus();
            }
        });

        input.addEventListener("keydown", (e) => {
            if (e.key === "Backspace" && !input.value && idx > 0) inputs[idx - 1].focus();
            if (e.key === "ArrowLeft" && idx > 0) inputs[idx - 1].focus();
            if (e.key === "ArrowRight" && idx < inputs.length - 1) inputs[idx + 1].focus();
        });

        input.addEventListener("paste", (e) => {
            e.preventDefault();
            const digits = (e.clipboardData || window.clipboardData)
                .getData("text")
                .replace(/\D/g, "")
                .slice(0, 6);
            if (!digits) return;
            digits.split("").forEach((ch, i) => {
                if (inputs[i]) inputs[i].value = ch;
            });
            setStatus("");
            syncUI();
            inputs[Math.min(digits.length, inputs.length - 1)].focus();
        });
    });

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            submitCode();
        });
    }

    inputs[0]?.focus();

    // 4. Resend countdown timer
    const resendBtn = document.getElementById("resendBtn");
    let timer = null;

    const startTimer = () => {
        if (!resendBtn) return;
        clearInterval(timer);
        let seconds = 30;
        resendBtn.disabled = true;
        resendBtn.innerHTML = `Resend code in <span id="timerCount">${seconds}</span>s`;

        timer = setInterval(() => {
            seconds -= 1;
            const countEl = document.getElementById("timerCount");
            if (seconds > 0) {
                if (countEl) countEl.textContent = seconds;
            } else {
                clearInterval(timer);
                resendBtn.disabled = false;
                resendBtn.textContent = "Resend code";
            }
        }, 1000);
    };

    if (resendBtn) {
        resendBtn.addEventListener("click", () => {
            setStatus("A new 6-digit code has been sent.", "success");
            startTimer();
        });
    }

    startTimer();

    // 5. Right-side typing loop
    const phrases = [
        "Split your bills effortlessly",
        "Track group trips in real time",
        "Settle balances in one tap",
        "Together. Settled. Transparent."
    ];
    const typedEl = document.getElementById("typedPhrase");
    let pIdx = 0;
    let cIdx = phrases[0].length;
    let deleting = true;

    const typeLoop = () => {
        if (!typedEl) return;
        const current = phrases[pIdx];
        if (!deleting) {
            cIdx += 1;
            typedEl.textContent = current.slice(0, cIdx);
            if (cIdx === current.length) {
                deleting = true;
                setTimeout(typeLoop, 1800);
                return;
            }
            setTimeout(typeLoop, 55);
        } else {
            cIdx -= 1;
            typedEl.textContent = current.slice(0, cIdx);
            if (cIdx === 0) {
                deleting = false;
                pIdx = (pIdx + 1) % phrases.length;
                setTimeout(typeLoop, 350);
                return;
            }
            setTimeout(typeLoop, 28);
        }
    };

    setTimeout(typeLoop, 1800);
})();