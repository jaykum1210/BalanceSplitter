/* =========================================================
0. THEME SYNC (Inherits theme from LandingPage / redirecting page)
   ========================================================= */
function applyAuthTheme(theme) {
    const resolvedTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolvedTheme);

    const themeLink = document.getElementById("theme-stylesheet");
    if (themeLink) {
        themeLink.href =
            resolvedTheme === "dark"
                ? "/CSS/Themes/DarkTheme.css"
                : "/CSS/Themes/LightTheme.css";
    }
}

window.addEventListener("storage", (e) => {
    if (e.key === "bs-theme" && (e.newValue === "light" || e.newValue === "dark")) {
        applyAuthTheme(e.newValue);
    }
});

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
    img.referrerPolicy = "no-referrer";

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
            credentials: "include", // Allows HttpOnly session cookie
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ credential: response.credential })
        })
        .then((res) => {
            if (!res.ok) throw new Error("Google sign-in failed");
            return res.json();
        })
        .then((data) => {
            const target = data.isOnboardingComplete
                ? "/Html/App/Dashboard.html"
                : "/Html/Auth/onboarding.html";
            window.location.href = target;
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

// VALIDATION RULES & SECURITY HELPERS
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_REGEX = /^[a-zA-Z\s.'-]{2,80}$/;
const HAS_LOWER_REGEX = /[a-z]/;
const HAS_UPPER_REGEX = /[A-Z]/;
const HAS_NUMBER_REGEX = /\d/;
const HAS_SPECIAL_REGEX = /[^A-Za-z0-9\s]/;
// Blocks 3 or more repeated digits like "111", "1111", "2222", "0000"
const REPEATED_DIGITS_REGEX = /(\d)\1{2,}/;
// Blocks obvious sequential digit patterns of length 4+ like "1234", "2345", "4321"
const SEQUENTIAL_DIGITS_REGEX = /(0123|1234|2345|3456|4567|5678|6789|9876|8765|7654|6543|5432|4321|3210)/;

function validateFullName(rawName) {
    const name = rawName.trim();
    if (!name) return "Please enter your full name.";
    if (name.length < 2) return "Full name must be at least 2 characters.";
    if (name.length > 80) return "Full name must be 80 characters or fewer.";
    if (!NAME_REGEX.test(name)) {
        return "Full name can only contain letters, spaces, dots, hyphens, and apostrophes.";
    }
    return "";
}

function validateEmail(rawEmail) {
    const email = rawEmail.trim().toLowerCase();
    if (!email) return "Please enter your email address.";
    if (email.length > 254) return "Email address is too long (max 254 characters).";
    if (!EMAIL_REGEX.test(email)) return "Please enter a valid email address (e.g., you@example.com).";
    return "";
}

function validateSignupPassword(password) {
    if (!password) return "Please create a password.";
    if (password.trim().length === 0 || /^\s|\s$/.test(password)) {
        return "Password cannot start or end with a space.";
    }
    if (password.length < 8) {
        return "Password must be at least 8 characters long.";
    }
    if (password.length > 15) {
        return "Password must be 15 characters or fewer.";
    }
    if (!HAS_LOWER_REGEX.test(password)) {
        return "Password must include at least 1 lowercase letter (a-z).";
    }
    if (!HAS_UPPER_REGEX.test(password)) {
        return "Password must include at least 1 uppercase letter (A-Z).";
    }
    if (!HAS_NUMBER_REGEX.test(password)) {
        return "Password must include at least 1 number (0-9).";
    }
    if (!HAS_SPECIAL_REGEX.test(password)) {
        return "Password must include at least 1 special character (e.g., ! @ # $ % & *).";
    }
    if (REPEATED_DIGITS_REGEX.test(password)) {
        return "Password cannot contain repeated number patterns like '1111' or '2222'.";
    }
    if (SEQUENTIAL_DIGITS_REGEX.test(password)) {
        return "Password cannot contain sequential number patterns like '1234' or '4321'.";
    }
    return "";
}

function setFieldError(inputEl, hasError) {
    if (!inputEl) return;
    inputEl.classList.toggle("is-invalid", hasError);
    inputEl.setAttribute("aria-invalid", String(hasError));
}

function clearFormErrors(formEl) {
    if (!formEl) return;
    formEl.querySelectorAll("input").forEach((input) => setFieldError(input, false));
}

// SLIDING PANEL, PASSWORD EYE TOGGLE & FORM HANDLERS
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("authContainer");
    const loginPane = container?.querySelector(".login-pane") || null;
    const signupPane = container?.querySelector(".signup-pane") || null;
    const visualSwitchBtn = document.getElementById("visualSwitchBtn");
    const visualHeading = document.getElementById("visualHeading");
    const visualDesc = document.getElementById("visualDesc");
    const loginStatus = document.getElementById("loginStatus");
    const signupStatus = document.getElementById("signupStatus");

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
        clearFormErrors(document.getElementById("loginForm"));
        clearFormErrors(document.getElementById("signupForm"));
        resetPasswordToggles();

        const incomingPane = isSignup ? signupPane : loginPane;
        const scrollWrap = incomingPane?.querySelector(".form-center-wrap");
        if (scrollWrap) scrollWrap.scrollTop = 0;

        if (visualSwitchBtn) {
            visualSwitchBtn.textContent = isSignup ? "Create an account" : "Log In";
        }
        if (visualHeading) {
            visualHeading.textContent = isSignup ? "Hello, friend." : "Welcome back.";
        }
        if (visualDesc) {
            visualDesc.textContent = isSignup
                ? "Enter your details and start splitting expenses effortlessly with your groups."
                : "Log back in to view your shared groups, track expenses, and settle balances.";
        }

        document.title = isSignup ? "Create Account | BalanceSplitter" : "Log In | BalanceSplitter";

        try {
            window.history.replaceState({}, "", `${window.location.pathname}?mode=${normalizedMode}`);
        } catch (_) {
            // Ignore History API errors on restricted origins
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

    // Delegated click & focus handlers
    if (!window.__bsAuthEventsBound) {
        window.__bsAuthEventsBound = true;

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
                    } catch (_) { }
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

    // Clear stale error messages and invalid borders while typing
    document.addEventListener("input", (e) => {
        if (!(e.target instanceof Element)) return;
        if (e.target.matches("input")) setFieldError(e.target, false);
        if (e.target.closest("#loginForm")) clearStatus(loginStatus);
        if (e.target.closest("#signupForm")) clearStatus(signupStatus);
    });

    // Security: Prevent saving passwords in browser storage on page hide
    window.addEventListener("pagehide", () => {
        resetPasswordToggles();
    });

    // Login Form Submit
    const loginForm = document.getElementById("loginForm");
    const loginSubmitBtn = document.getElementById("loginSubmitBtn");

    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (loginSubmitBtn && loginSubmitBtn.disabled) return;

            clearFormErrors(loginForm);
            const emailInput = document.getElementById("loginEmail");
            const passwordInput = document.getElementById("loginPassword");

            const email = (emailInput?.value || "").trim().toLowerCase();
            const password = passwordInput?.value || "";

            const emailError = validateEmail(email);
            if (emailError) {
                setFieldError(emailInput, true);
                emailInput?.focus();
                showStatus(loginStatus, "error", emailError);
                return;
            }

            if (!password) {
                setFieldError(passwordInput, true);
                passwordInput?.focus();
                showStatus(loginStatus, "error", "Please enter your password.");
                return;
            }

            if (password.length > 128) {
                setFieldError(passwordInput, true);
                passwordInput?.focus();
                showStatus(loginStatus, "error", "Invalid email or password.");
                return;
            }

            setSubmitting(loginSubmitBtn, true, "Logging in...", "Log In");

            // Demo delay — replace with your fetch("/api/auth/login", ...) call
            // Note: Always use HTTPS and credentials: "include" for HttpOnly cookies
            setTimeout(() => {
                if (passwordInput) passwordInput.value = "";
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

            clearFormErrors(signupForm);
            const nameInput = document.getElementById("signupName");
            const emailInput = document.getElementById("signupEmail");
            const passwordInput = document.getElementById("signupPassword");

            const fullName = (nameInput?.value || "").trim();
            const email = (emailInput?.value || "").trim().toLowerCase();
            const password = passwordInput?.value || "";

            const nameError = validateFullName(fullName);
            if (nameError) {
                setFieldError(nameInput, true);
                nameInput?.focus();
                showStatus(signupStatus, "error", nameError);
                return;
            }

            const emailError = validateEmail(email);
            if (emailError) {
                setFieldError(emailInput, true);
                emailInput?.focus();
                showStatus(signupStatus, "error", emailError);
                return;
            }

            const passwordError = validateSignupPassword(password);
            if (passwordError) {
                setFieldError(passwordInput, true);
                passwordInput?.focus();
                showStatus(signupStatus, "error", passwordError);
                return;
            }

            setSubmitting(signupSubmitBtn, true, "Creating account...", "Create Account");

            // Demo delay — replace with your fetch("/api/auth/signup", ...) call
            setTimeout(() => {
                if (passwordInput) passwordInput.value = "";
                setSubmitting(signupSubmitBtn, false, "Creating account...", "Create Account");
                showStatus(signupStatus, "success", "Account validated! Redirecting to email verification...");

                setTimeout(() => {
                    const currentTheme =
                        document.documentElement.getAttribute("data-theme") ||
                        localStorage.getItem("bs-theme") ||
                        "light";
                    window.location.href = `VerifyEmail.html?email=${encodeURIComponent(email)}&theme=${encodeURIComponent(currentTheme)}`;
                }, 500);
            }, 900);
        });
    }
});