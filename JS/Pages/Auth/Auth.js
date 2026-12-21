/* =========================================================
   1. GOOGLE SIGN-IN (Google Identity Services)
   Replace YOUR_GOOGLE_CLIENT_ID below with your real ID
   from Google Cloud Console -> APIs & Services -> Credentials
   ========================================================= */
const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com";
let hasWarnedMissingClientId = false;
let isGoogleInitialized = false;

function isConfiguredGoogleClientId() {
    return Boolean(
        GOOGLE_CLIENT_ID && !GOOGLE_CLIENT_ID.startsWith("YOUR_GOOGLE_CLIENT_ID")
    );
}

function decodeJwtPayload(token) {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
    const jsonPayload = decodeURIComponent(
        atob(padded)
            .split("")
            .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
            .join("")
    );
    return JSON.parse(jsonPayload);
}

function renderGoogleUserPreview(previewEl, user) {
    if (!previewEl) return;

    previewEl.textContent = "";

    const img = document.createElement("img");
    img.src = user.picture || "";
    img.alt = user.name || "Google user";

    const info = document.createElement("div");
    info.className = "google-user-info";

    const nameEl = document.createElement("strong");
    nameEl.textContent = user.name || "";

    const emailEl = document.createElement("span");
    emailEl.textContent = user.email || "";

    info.appendChild(nameEl);
    info.appendChild(emailEl);
    previewEl.appendChild(img);
    previewEl.appendChild(info);
    previewEl.classList.add("visible");
}

function handleGoogleCredentialResponse(response) {
    try {
        const user = decodeJwtPayload(response.credential);
        const container = document.getElementById("authContainer");
        const isSignup = container && container.classList.contains("is-signup");

        const statusEl = document.getElementById(isSignup ? "signupStatus" : "loginStatus");
        const previewEl = document.getElementById(isSignup ? "googleUserSignup" : "googleUserLogin");

        renderGoogleUserPreview(previewEl, user);

        if (statusEl) {
            statusEl.className = "status-msg success";
            statusEl.textContent = `Signed in with Google as ${user.email}. Ready to send token to backend.`;
        }

        // Connect to your Spring Boot backend endpoint:
        /*
        fetch("/api/auth/google", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ credential: response.credential })
        })
        .then((res) => {
            if (!res.ok) throw new Error("Google sign-in failed");
            return res.json();
        })
        .then(() => {
            window.location.href = "/Html/App/Dashboard.html";
        })
        .catch((err) => {
            console.error("Google auth error:", err);
            if (statusEl) {
                statusEl.className = "status-msg error";
                statusEl.textContent = "Google sign-in failed. Please try again.";
            }
        });
        */
    } catch (err) {
        console.error("Failed to decode Google credential:", err);
    }
}

function getGoogleButtonWidth(slot) {
    const parentWidth = slot?.parentElement?.clientWidth || 372;
    return Math.max(220, Math.min(372, Math.floor(parentWidth)));
}

function initGoogleButtons() {
    if (!isConfiguredGoogleClientId()) {
        if (!hasWarnedMissingClientId) {
            console.warn(
                "Google Sign-In paused: replace GOOGLE_CLIENT_ID in Auth.js with your real OAuth Client ID."
            );
            hasWarnedMissingClientId = true;
        }
        return;
    }

    if (!window.google || !google.accounts || !google.accounts.id) return;

    if (!isGoogleInitialized) {
        google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: handleGoogleCredentialResponse,
            auto_select: false
        });
        isGoogleInitialized = true;
    }

    const baseConfig = {
        type: "standard",
        theme: "outline",
        size: "large",
        text: "continue_with",
        shape: "rectangular"
    };

    ["googleBtnLogin", "googleBtnSignup"].forEach((id) => {
        const slot = document.getElementById(id);
        if (!slot) return;
        slot.textContent = "";
        google.accounts.id.renderButton(slot, {
            ...baseConfig,
            width: getGoogleButtonWidth(slot)
        });
    });
}

window.addEventListener("load", () => {
    if (!isConfiguredGoogleClientId()) {
        initGoogleButtons();
        return;
    }

    if (window.google && google.accounts && google.accounts.id) {
        initGoogleButtons();
    } else {
        const checkGis = setInterval(() => {
            if (window.google && google.accounts && google.accounts.id) {
                clearInterval(checkGis);
                initGoogleButtons();
            }
        }, 150);
        setTimeout(() => clearInterval(checkGis), 8000);
    }
});

/* =========================================================
   2. SLIDING PANEL, PASSWORD EYE TOGGLE & FORM HANDLERS
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("authContainer");
    const loginPane = container?.querySelector(".login-pane") || null;
    const signupPane = container?.querySelector(".signup-pane") || null;
    const visualSwitchBtn = document.getElementById("visualSwitchBtn");
    const visualHeading = document.getElementById("visualHeading");
    const visualDesc = document.getElementById("visualDesc");
    const loginStatus = document.getElementById("loginStatus");
    const signupStatus = document.getElementById("signupStatus");

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function clearStatus(statusEl) {
        if (!statusEl) return;
        statusEl.className = "status-msg";
        statusEl.textContent = "";
    }

    function showStatus(statusEl, type, message) {
        if (!statusEl) return;
        statusEl.className = `status-msg ${type}`;
        statusEl.textContent = message;
    }

    function setSubmitting(btn, isLoading, loadingText, defaultText) {
        if (!btn) return;
        const label = btn.querySelector(".btn-label");
        btn.disabled = isLoading;
        btn.classList.toggle("is-loading", isLoading);
        if (label) {
            label.textContent = isLoading ? loadingText : defaultText;
        }
    }

    function getPasswordInput(pwBtn) {
        const targetId =
            pwBtn.dataset.pw ||
            pwBtn.dataset.target ||
            pwBtn.getAttribute("aria-controls");
        return (
            (targetId && document.getElementById(targetId)) ||
            pwBtn.closest(".input-wrap")?.querySelector("input")
        );
    }

    function syncPasswordToggle(pwBtn, isVisible) {
        const label = isVisible ? "Hide password" : "Show password";
        pwBtn.classList.toggle("is-visible", isVisible);
        pwBtn.setAttribute("aria-pressed", String(isVisible));
        pwBtn.setAttribute("aria-label", label);
        pwBtn.setAttribute("title", label);

        const eye = pwBtn.querySelector(".icon-eye");
        const eyeOff = pwBtn.querySelector(".icon-eye-off");

        if (eye && eyeOff) {
            eye.hidden = isVisible;
            eyeOff.hidden = !isVisible;
            eye.style.display = isVisible ? "none" : "block";
            eyeOff.style.display = isVisible ? "block" : "none";
            return;
        }

        const icon = pwBtn.querySelector("i");
        if (icon) {
            icon.className = isVisible ? "fa-regular fa-eye-slash" : "fa-regular fa-eye";
            return;
        }

        pwBtn.textContent = isVisible ? "Hide" : "Show";
    }

    function resetPasswordToggles() {
        document.querySelectorAll(".pw-toggle").forEach((btn) => {
            const input = getPasswordInput(btn);
            if (input) input.type = "password";
            syncPasswordToggle(btn, false);
        });
    }

    function syncPaneInteractivity(isSignup) {
        if (loginPane) {
            loginPane.setAttribute("aria-hidden", String(isSignup));
            loginPane.inert = isSignup;
        }
        if (signupPane) {
            signupPane.setAttribute("aria-hidden", String(!isSignup));
            signupPane.inert = !isSignup;
        }
    }

    function setAuthMode(mode) {
        if (!container) return;
        const normalizedMode = mode === "signup" ? "signup" : "login";
        const isSignup = normalizedMode === "signup";

        // Prevent viewport jump-scroll if an exiting input had focus during slide
        const exitingPane = isSignup ? loginPane : signupPane;
        if (
            document.activeElement &&
            exitingPane &&
            exitingPane.contains(document.activeElement)
        ) {
            document.activeElement.blur();
        }

        container.classList.toggle("is-signup", isSignup);
        syncPaneInteractivity(isSignup);
        clearStatus(loginStatus);
        clearStatus(signupStatus);
        resetPasswordToggles();

        // Reset vertical scroll position on the incoming pane
        const incomingPane = isSignup ? signupPane : loginPane;
        const scrollWrap = incomingPane?.querySelector(".form-center-wrap");
        if (scrollWrap) scrollWrap.scrollTop = 0;

        if (visualSwitchBtn) {
            visualSwitchBtn.textContent = isSignup ? "Log In" : "Create an account";
        }
        if (visualHeading) {
            visualHeading.textContent = isSignup ? "Welcome back." : "Hello, friend.";
        }
        if (visualDesc) {
            visualDesc.textContent = isSignup
                ? "Log back in to view your shared groups, track expenses, and settle balances."
                : "Enter your details and start splitting expenses effortlessly with your groups.";
        }

        document.title = isSignup ? "Create Account | BalanceSplitter" : "Log In | BalanceSplitter";

        try {
            window.history.replaceState({}, "", `${window.location.pathname}?mode=${normalizedMode}`);
        } catch (_) {
            // Ignore History API errors on restricted origins (e.g. file://)
        }
    }

    // Apply initial mode from URL (?mode=signup or #signup) without animating on load
    const params = new URLSearchParams(window.location.search);
    const startMode =
        params.get("mode") === "signup" || window.location.hash === "#signup"
            ? "signup"
            : "login";

    if (container) container.classList.add("is-initializing");
    setAuthMode(startMode);
    resetPasswordToggles();
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            if (container) container.classList.remove("is-initializing");
        });
    });

    // Delegated click & focus handlers (guarded to prevent double-binding)
    if (!window.__bsAuthEventsBound) {
        window.__bsAuthEventsBound = true;

        // Keep password input focused while clicking the eye icon
        document.addEventListener("mousedown", (e) => {
            if (!(e.target instanceof Element)) return;
            if (e.target.closest(".pw-toggle")) {
                e.preventDefault();
            }
        });

        document.addEventListener("click", (e) => {
            if (!(e.target instanceof Element)) return;

            const pwBtn = e.target.closest(".pw-toggle");
            if (pwBtn) {
                e.preventDefault();
                const input = getPasswordInput(pwBtn);
                if (!input) return;

                const wasFocused = document.activeElement === input;
                const start = wasFocused ? input.selectionStart : null;
                const end = wasFocused ? input.selectionEnd : null;

                const showPassword = input.type === "password";
                input.type = showPassword ? "text" : "password";
                syncPasswordToggle(pwBtn, showPassword);

                if (wasFocused && start !== null && end !== null) {
                    try {
                        input.setSelectionRange(start, end);
                    } catch (_) {
                        // Ignore browsers that block selection updates during type swap
                    }
                }
                return;
            }

            const panelBtn = e.target.closest("#visualSwitchBtn");
            if (panelBtn && container) {
                e.preventDefault();
                setAuthMode(container.classList.contains("is-signup") ? "login" : "signup");
                return;
            }

            const modeBtn = e.target.closest("[data-mode-switch]");
            if (modeBtn) {
                e.preventDefault();
                setAuthMode(modeBtn.dataset.modeSwitch);
            }
        });
    }

    // Clear stale error messages while typing
    document.addEventListener("input", (e) => {
        if (!(e.target instanceof Element)) return;
        if (e.target.closest("#loginForm")) clearStatus(loginStatus);
        if (e.target.closest("#signupForm")) clearStatus(signupStatus);
    });

    // Login Form Submit
    const loginForm = document.getElementById("loginForm");
    const loginSubmitBtn = document.getElementById("loginSubmitBtn");

    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (loginSubmitBtn && loginSubmitBtn.disabled) return;

            const email = document.getElementById("loginEmail")?.value.trim() || "";
            const password = document.getElementById("loginPassword")?.value || "";

            if (!email || !password) {
                showStatus(loginStatus, "error", "Please enter both your email address and password.");
                return;
            }
            if (!EMAIL_REGEX.test(email)) {
                showStatus(loginStatus, "error", "Please enter a valid email address.");
                return;
            }

            setSubmitting(loginSubmitBtn, true, "Logging in...", "Log In");

            // Demo delay — replace with your fetch("/api/auth/login", ...) call
            setTimeout(() => {
                setSubmitting(loginSubmitBtn, false, "Logging in...", "Log In");
                showStatus(loginStatus, "success", "Login validated! Ready to connect to /api/auth/login.");
            }, 900);
        });
    }

    // Sign Up Form Submit
    const signupForm = document.getElementById("signupForm");
    const signupSubmitBtn = document.getElementById("signupSubmitBtn");

    if (signupForm) {
        signupForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (signupSubmitBtn && signupSubmitBtn.disabled) return;

            const fullName = document.getElementById("signupName")?.value.trim() || "";
            const email = document.getElementById("signupEmail")?.value.trim() || "";
            const password = document.getElementById("signupPassword")?.value || "";

            if (!fullName) {
                showStatus(signupStatus, "error", "Please enter your full name.");
                return;
            }
            if (!EMAIL_REGEX.test(email)) {
                showStatus(signupStatus, "error", "Please enter a valid email address.");
                return;
            }
            if (password.length < 6) {
                showStatus(signupStatus, "error", "Password must be at least 6 characters.");
                return;
            }

            setSubmitting(signupSubmitBtn, true, "Creating account...", "Create Account");

            // Demo delay — replace with your fetch("/api/auth/signup", ...) call
            setTimeout(() => {
                setSubmitting(signupSubmitBtn, false, "Creating account...", "Create Account");
                showStatus(signupStatus, "success", "Account validated! Ready to connect to /api/auth/signup.");
            }, 900);
        });
    }
});