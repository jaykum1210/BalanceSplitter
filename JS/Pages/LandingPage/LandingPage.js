// HERO RECEIPT: DATA & CONFIGURATION
const totalBill = 186.00;

/* Receipt Line Items & Per-Person Unit Costs */
const items = {
    baati: { label: 'BAATI', unitPrice: 120.00 / 4 },
    lassi: { label: 'LASSI', unitPrice: 42.00 / 3 },
    chai: { label: 'CHAI', unitPrice: 24.00 / 4 }
};

/* Group Members & Ordered Items */
const members = [
    { name: 'JOHN', prefix: ' · YOU', isPayer: false, ordered: ['baati', 'lassi', 'chai'] },
    { name: 'ALEX', prefix: '', isPayer: false, ordered: ['baati', 'lassi', 'chai'] },
    { name: 'LIAM', prefix: '', isPayer: false, ordered: ['baati', 'lassi', 'chai'] },
    { name: 'MAYA', prefix: ' · PAID', isPayer: true, ordered: ['baati', 'chai'] }
];

/* Receipt DOM References */
const membersListEl = document.getElementById('members-list');
const owedAmountEl = document.getElementById('owed-amount');
const buttons = document.querySelectorAll('.split-btn');

// HERO RECEIPT: SPLIT RENDERER
function renderSplit(mode) {
    let payerShare = 0;

    /* Build Member Rows Based on Active Split Mode */
    membersListEl.innerHTML = members.map(member => {
        let share = 0;
        let description = '';

        if (mode === 'equal') {
            share = totalBill / members.length;
            description = `${member.prefix} — ¼ OF BILL`;
        } else {
            share = member.ordered.reduce((sum, key) => sum + items[key].unitPrice, 0);
            const itemLabels = member.ordered.map(key => items[key].label).join(' · ');
            description = `${member.prefix} — ${itemLabels}`;
        }

        if (member.isPayer) {
            payerShare = share;
        }

        return `
            <div class="row">
                <span class="member-info">
                    <span class="member-name">${member.name}</span><span class="member-tags">${description}</span>
                </span>
                <span class="leader"></span>
                <span class="member-amount">${share.toFixed(2)}</span>
            </div>
        `;
    }).join('');

    /* Update Total Owed to Payer */
    const owedToPayer = totalBill - payerShare;
    owedAmountEl.textContent = `+${owedToPayer.toFixed(2)}`;
}

/* Attach Receipt Split Mode Tab Listeners */
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderSplit(btn.dataset.mode);
    });
});

/* Initial Receipt Render */
renderSplit('item');

// MARQUEE ANIMATION DIAGNOSTICS
(() => {
    const track = document.querySelector('.marquee-track');
    const cs = track ? getComputedStyle(track) : null;

    console.log({
        windowsReducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
        trackFound: !!track,
        animationName: cs?.animationName,
        animationDuration: cs?.animationDuration,
        animationPlayState: cs?.animationPlayState,
        transform: cs?.transform
    });
})();

// CORE FEATURES INTERACTIVE SHOWCASE
document.addEventListener("DOMContentLoaded", () => {

    /* Reusable Helper: Glide Sliding Pill Under Active Button */
    function movePillSlider(sliderEl, activeBtn) {
        if (!sliderEl || !activeBtn) return;
        sliderEl.style.width = `${activeBtn.offsetWidth}px`;
        sliderEl.style.height = `${activeBtn.offsetHeight}px`;
        sliderEl.style.top = `${activeBtn.offsetTop}px`;
        sliderEl.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    }

    //  1. SMOOTH 4-TAB PANEL SWITCHER
    const tabButtons = document.querySelectorAll(".cf-tab-item");
    const panels = document.querySelectorAll(".cf-panel");

    tabButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetIndex = btn.dataset.tab;

            /* Update Active Tab Button State */
            tabButtons.forEach((t) => {
                t.classList.remove("active");
                t.setAttribute("aria-selected", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");

            /* Toggle Visible Feature Panel */
            panels.forEach((panel) => {
                panel.classList.toggle("active", panel.dataset.panel === targetIndex);
            });

            /* Recalculate Slider Position When Returning to Tab 01 */
            if (targetIndex === "0") {
                movePillSlider(
                    document.getElementById("modePillSlider"),
                    document.querySelector(".mode-pill.active")
                );
            }
        });
    });

    // 2. SCREEN 01: INTERACTIVE SPLIT MODES
    const assigneesCycle = ["Alex", "Maya", "Liam", "John", "Everyone"];

    /* Sample Bill Line Items */
    const billItems = [
        { name: "Tonkotsu ramen", assignee: "Alex", price: 24.00 },
        { name: "Gyoza — shared", assignee: "Everyone", price: 12.00 },
        { name: "Karaage chicken", assignee: "Maya", price: 18.40 },
        { name: "Matcha parfait", assignee: "Liam", price: 9.80 },
        { name: "Extra noodles", assignee: "John", price: 6.20 },
        { name: "Green tea", assignee: "Everyone", price: 26.00 }
    ];

    /* Group Member Profiles */
    const baseMembers = [
        { name: "Alex", avatar: "A", bg: "bg-a" },
        { name: "Maya", avatar: "M", bg: "bg-b" },
        { name: "Liam", avatar: "L", bg: "bg-c" },
        { name: "John", avatar: "J", bg: "bg-d" }
    ];

    /* Preset Calculation Modes (Equal, Exact, Percent, Shares) */
    const presetSplits = {
        equal: {
            badge: "Equal (1/4)",
            amounts: [24.10, 24.10, 24.10, 24.10],
            notes: ["25% equal split", "25% equal split", "25% equal split", "25% equal split"]
        },
        exact: {
            badge: "Exact amount",
            amounts: [40.00, 25.00, 18.40, 13.00],
            notes: ["Exact $40.00", "Exact $25.00", "Exact $18.40", "Exact $13.00"]
        },
        percent: {
            badge: "Custom %",
            amounts: [38.56, 28.92, 19.28, 9.64],
            notes: ["40% of bill", "30% of bill", "20% of bill", "10% of bill"]
        },
        shares: {
            badge: "10 shares",
            amounts: [38.56, 28.92, 19.28, 9.64],
            notes: ["4 shares (40%)", "3 shares (30%)", "2 shares (20%)", "1 share (10%)"]
        }
    };

    /* Screen 01 State & DOM Elements */
    let currentMode = "item";
    const totalBill = 96.40;
    const billItemsBox = document.getElementById("billItemsBox");
    const memberCardsStack = document.getElementById("memberCardsStack");
    const segmentedProgress = document.getElementById("segmentedProgress");
    const modePills = document.querySelectorAll(".mode-pill");
    const modePillSlider = document.getElementById("modePillSlider");
    const segColors = ["#067A55", "#1E9E72", "#64C3A0", "#B8E5D4"];

    /* Calculate Per-Member Totals in Itemized Mode */
    function calculateByItem() {
        const totals = { Alex: 0, Maya: 0, Liam: 0, John: 0 };

        billItems.forEach((item) => {
            if (item.assignee === "Everyone") {
                const split = item.price / 4;
                totals.Alex += split;
                totals.Maya += split;
                totals.Liam += split;
                totals.John += split;
            } else if (totals[item.assignee] !== undefined) {
                totals[item.assignee] += item.price;
            }
        });

        return baseMembers.map((m) => {
            const amt = Number(totals[m.name].toFixed(2));
            const pct = Math.round((amt / totalBill) * 100);
            return { ...m, amount: amt, pct, note: `${pct}% of bill` };
        });
    }

    /* Render Bill Items, Member Share Cards & Segmented Bar */
    function renderSplitUI() {
        const isItemMode = currentMode === "item";

        /* Render Item Rows */
        billItemsBox.innerHTML = billItems.map((item, idx) => {
            const label = isItemMode ? item.assignee : presetSplits[currentMode].badge;
            const cls = isItemMode ? "item-assignee-btn clickable" : "item-assignee-btn";
            const title = isItemMode ? "Click to reassign item" : "";

            return `
                <div class="bill-item-row">
                    <span class="item-name-text">${item.name}</span>
                    <button type="button" class="${cls}" data-item-idx="${idx}" title="${title}">${label}</button>
                    <span class="item-cost">$${item.price.toFixed(2)}</span>
                </div>
            `;
        }).join("");

        /* Enable Click-to-Reassign in By-Item Mode */
        if (isItemMode) {
            billItemsBox.querySelectorAll(".item-assignee-btn").forEach((btn) => {
                btn.addEventListener("click", () => {
                    const idx = Number(btn.dataset.itemIdx);
                    const currentIdx = assigneesCycle.indexOf(billItems[idx].assignee);
                    billItems[idx].assignee = assigneesCycle[(currentIdx + 1) % assigneesCycle.length];
                    renderSplitUI();
                });
            });
        }

        /* Compute Member Breakdown Data */
        const memberData = isItemMode
            ? calculateByItem()
            : baseMembers.map((m, i) => {
                const amt = presetSplits[currentMode].amounts[i];
                const pct = Math.round((amt / totalBill) * 100);
                return { ...m, amount: amt, pct, note: presetSplits[currentMode].notes[i] };
            });

        /* Render Member Share Cards */
        memberCardsStack.innerHTML = memberData.map((m) => `
            <div class="member-share-card">
                <div class="member-card-top">
                    <div class="member-info-left">
                        <span class="avatar-circle ${m.bg}">${m.avatar}</span>
                        <div>
                            <div class="member-name">${m.name}</div>
                            <div class="member-sub">${m.note}</div>
                        </div>
                    </div>
                    <div class="member-amount">$${m.amount.toFixed(2)}</div>
                </div>
                <div class="member-bar-track">
                    <div class="member-bar-fill" style="width: ${m.pct}%;"></div>
                </div>
            </div>
        `).join("");

        /* Update Bottom Segmented Progress Bar */
        const segSpans = segmentedProgress.querySelectorAll(".seg-fill");
        memberData.forEach((m, idx) => {
            if (segSpans[idx]) {
                segSpans[idx].style.width = `${m.pct}%`;
                segSpans[idx].style.backgroundColor = segColors[idx];
            }
        });
    }

    /* Split Mode Pill Click Listeners */
    modePills.forEach((pill) => {
        pill.addEventListener("click", () => {
            modePills.forEach((p) => p.classList.remove("active"));
            pill.classList.add("active");
            movePillSlider(modePillSlider, pill);
            currentMode = pill.dataset.mode;
            renderSplitUI();
        });
    });

    /* Initial Screen 01 Render & Slider Alignment */
    renderSplitUI();
    requestAnimationFrame(() => {
        movePillSlider(modePillSlider, document.querySelector(".mode-pill.active"));
    });

    // 3. SCREEN 02: AUTO-NETTING TOGGLE
    const autoNetBtn = document.getElementById("toggleCancelHighlightBtn");
    const rawDebtItems = document.querySelectorAll(".raw-debt-item");
    let showCancelledStrike = true;

    if (autoNetBtn) {
        autoNetBtn.addEventListener("click", () => {
            showCancelledStrike = !showCancelledStrike;
            rawDebtItems.forEach((item, i) => {
                if ([1, 2, 3, 5].includes(i)) {
                    item.classList.toggle("is-cancelled", showCancelledStrike);
                }
            });
        });
    }

    // 4. SCREEN 03: LIVE CHAT PREVIEW
    const chatForm = document.getElementById("chatPreviewForm");
    const chatInput = document.getElementById("chatPreviewInput");
    const chatSubmitBtn = document.getElementById("chatSubmitBtn");
    const chatBox = document.getElementById("chatMessagesBox");

    /* Toggle Send Button Active State Based on Input Text */
    function updateChatButtonState() {
        if (!chatInput || !chatSubmitBtn) return;
        const hasText = chatInput.value.trim().length > 0;
        chatSubmitBtn.classList.toggle("has-text", hasText);
        chatSubmitBtn.disabled = !hasText;
    }

    if (chatInput) {
        chatInput.addEventListener("input", updateChatButtonState);
        updateChatButtonState();
    }

    /* Append New Outgoing Message on Form Submit */
    if (chatForm && chatInput && chatBox) {
        chatForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const text = chatInput.value.trim();
            if (!text) return;

            const msg = document.createElement("div");
            msg.className = "chat-msg-right";
            msg.innerHTML = `
                <div class="chat-bubble-dark">${text.replace(/</g, "&lt;")}</div>
                <div class="chat-meta">You · Just now</div>
            `;

            chatBox.appendChild(msg);
            chatBox.scrollTop = chatBox.scrollHeight;
            chatInput.value = "";
            updateChatButtonState();
        });
    }

    // 5. SCREEN 04: INTERACTIVE ANALYTICS CHARTS
    const donutData = {
        Dining: { amount: "$791", label: "Dining (46%)" },
        Stays: { amount: "$654", label: "Stays (38%)" },
        Transit: { amount: "$275", label: "Transit (16%)" }
    };

    const donutSegs = document.querySelectorAll(".donut-seg");
    const legendItems = document.querySelectorAll(".legend-item");
    const donutCenterValue = document.getElementById("donutCenterValue");
    const donutCenterSub = document.getElementById("donutCenterSub");

    /* Sync Donut Ring Segment, Legend Item & Center Label */
    function highlightCategory(cat) {
        donutSegs.forEach((seg) => seg.classList.toggle("active", seg.dataset.cat === cat));
        legendItems.forEach((item) => item.classList.toggle("active", item.dataset.cat === cat));

        if (donutData[cat]) {
            donutCenterValue.textContent = donutData[cat].amount;
            donutCenterSub.textContent = donutData[cat].label;
        }
    }

    /* Donut Segment & Legend Event Listeners */
    donutSegs.forEach((seg) => {
        seg.addEventListener("click", () => highlightCategory(seg.dataset.cat));
        seg.addEventListener("mouseenter", () => highlightCategory(seg.dataset.cat));
    });

    legendItems.forEach((item) => {
        item.addEventListener("click", () => highlightCategory(item.dataset.cat));
    });

    /* Monthly Bar Chart & KPI Card Synchronization */
    const barCols = document.querySelectorAll(".bar-col");
    const kpiMonthLabel = document.getElementById("kpiMonthLabel");
    const kpiTotalSpend = document.getElementById("kpiTotalSpend");
    const kpiYourShare = document.getElementById("kpiYourShare");
    const kpiTopCategory = document.getElementById("kpiTopCategory");

    barCols.forEach((col) => {
        col.addEventListener("click", () => {
            barCols.forEach((c) => c.classList.remove("active"));
            col.classList.add("active");

            const month = col.dataset.month;
            const total = Number(col.dataset.total).toLocaleString("en-US", { minimumFractionDigits: 2 });
            const share = Number(col.dataset.share).toLocaleString("en-US", { minimumFractionDigits: 2 });

            kpiMonthLabel.textContent = `Group spend · ${month}`;
            kpiTotalSpend.textContent = `$${total}`;
            kpiYourShare.textContent = `$${share}`;
            kpiTopCategory.textContent = col.dataset.top;
            donutCenterValue.textContent = `$${Number(col.dataset.total).toLocaleString("en-US")}`;
            donutCenterSub.textContent = month;
        });
    });

    // 6. WINDOW RESIZE HANDLER
    window.addEventListener("resize", () => {
        movePillSlider(modePillSlider, document.querySelector(".mode-pill.active"));
    });
});

document.addEventListener("DOMContentLoaded", () => {
    // Scope queries to the comparison section so it won't conflict with other page components
    const ovbSection = document.getElementById("old-vs-balanced");
    if (!ovbSection) return;

    // 1. COMPARISON STAGE DATA (5 Stages: Old Way vs. The Balanced Way)
    const stages = [
        {
            oldBadge: "Chat & Notes",
            oldTitle: "Totals typed hurriedly in a group chat",
            oldDesc: "Someone drops a raw number without mentioning who joined, whether tax was included, or which currency was used.",
            oldLines: [
                { left: "Alex (in chat)", right: "\"dinner was 186 btw\"" },
                { left: "Maya", right: "\"wait did that include drinks?\"" },
                { left: "Status", right: "Unverified · No breakdown", err: true }
            ],
            oldStat: "Context lost immediately",

            balBadge: "Shared Ledger",
            balTitle: "Structured entry visible to everyone at once",
            balDesc: "Payer, participants, split rule, and timestamp are recorded in one clean ledger entry that syncs across the whole group.",
            balLines: [
                { left: "Kaiseki Dinner", right: "$186.00" },
                { left: "Paid by Liam", right: "4 members" },
                { left: "Ledger State", right: "Synced · Live", ok: true }
            ],
            balStat: "Logged in 8 seconds"
        },
        {
            oldBadge: "Calculator Math",
            oldTitle: "Manual rounding & broken spreadsheet formulas",
            oldDesc: "Dividing shared appetizers while excluding one person's drinks quickly turns into rough guesses and #REF! errors.",
            oldLines: [
                { left: "Ramen + Gyoza", right: "$96.40 / 4 ?" },
                { left: "Spreadsheet cell", right: "#VALUE! error", err: true },
                { left: "Rounding gap", right: "Off by $4.30", err: true }
            ],
            oldStat: "Math rarely adds up",

            balBadge: "6 Split Modes",
            balTitle: "Item-by-item, shares, exact, or percentage math",
            balDesc: "Assign individual dishes to specific friends and split shared plates equally—totals balance to the exact cent automatically.",
            balLines: [
                { left: "Alex (Ramen + shared)", right: "$33.50" },
                { left: "Maya (Karaage + shared)", right: "$27.90" },
                { left: "Liam & John", right: "$35.00", ok: true }
            ],
            balStat: "Balanced to $0.00"
        },
        {
            oldBadge: "Camera Roll",
            oldTitle: "Scrolling through 200 messages for one receipt",
            oldDesc: "Days later, nobody can find the photo of the itemized bill buried beneath trip selfies and memes.",
            oldLines: [
                { left: "IMG_4829.jpg", right: "Buried in chat" },
                { left: "Tax & service line", right: "Unreadable" },
                { left: "Dispute risk", right: "High", err: true }
            ],
            oldStat: "5+ mins of scrolling",

            balBadge: "Inline Proof",
            balTitle: "Receipts & notes attached right to the expense",
            balDesc: "Open any transaction in the activity feed to inspect the attached receipt and line-item breakdown in one tap.",
            balLines: [
                { left: "Receipt · #042", right: "Attached" },
                { left: "Itemized lines", right: "6 verified" },
                { left: "Visibility", right: "All members", ok: true }
            ],
            balStat: "1-tap verification"
        },
        {
            oldBadge: "6 Circular IOUs",
            oldTitle: "Everyone paying everyone else back and forth",
            oldDesc: "John owes Maya, You owe Maya, Liam owes You, John owes Liam—six separate transfers moving the same money twice.",
            oldLines: [
                { left: "John → Maya → Liam", right: "6 transfers" },
                { left: "Total cash moved", right: "$226.50", err: true },
                { left: "Redundant churn", right: "+$96.00 extra", err: true }
            ],
            oldStat: "6 messy payments",

            balBadge: "Auto-Netting",
            balTitle: "Debt simplification collapses tangled chains",
            balDesc: "BalanceSplitter nets overlapping balances automatically so the entire group settles in the fewest direct payouts.",
            balLines: [
                { left: "John → Maya (Direct)", right: "$86.50" },
                { left: "Alex → Maya (Direct)", right: "$44.00" },
                { left: "Transfers saved", right: "6 → 2 payouts", ok: true }
            ],
            balStat: "-$96.00 cash churn"
        },
        {
            oldBadge: "Manual Nudges",
            oldTitle: "Tracking partial payments in a notes app",
            oldDesc: "When someone pays half now and half next week, you're left subtracting numbers manually and sending awkward reminders.",
            oldLines: [
                { left: "Notes app entry", right: "\"paid 50 so far?\"" },
                { left: "Remaining owed", right: "Unclear", err: true },
                { left: "Follow-up", right: "3 reminder texts", err: true }
            ],
            oldStat: "Days of chasing",

            balBadge: "Partial Settle-Up",
            balTitle: "Full or partial settlements tracked in real time",
            balDesc: "Record partial payments in one click—remaining balances recalculate immediately for everyone in the group.",
            balLines: [
                { left: "Partial payment", right: "-$50.00 logged" },
                { left: "Updated balance", right: "$36.50 left" },
                { left: "Group status", right: "Synced live", ok: true }
            ],
            balStat: "Zero awkward texts"
        }
    ];

    // 2. DOM ELEMENT REFERENCES
    const railBtns = ovbSection.querySelectorAll(".step-rail-btn");
    const oldBadge = document.getElementById("oldBadge");
    const balBadge = document.getElementById("balBadge");
    const oldContentArea = document.getElementById("oldContentArea");
    const balContentArea = document.getElementById("balContentArea");
    const oldFooterStat = document.getElementById("oldFooterStat");
    const balFooterStat = document.getElementById("balFooterStat");

    // 3. RENDER FUNCTION (Updates Both Halves of the Comparison Canvas)
    function renderStage(index) {
        const s = stages[index];
        if (!s || !oldContentArea || !balContentArea) return;

        // Update top pill badges and bottom footer metrics
        oldBadge.textContent = s.oldBadge;
        balBadge.textContent = s.balBadge;
        oldFooterStat.textContent = s.oldStat;
        balFooterStat.textContent = s.balStat;

        // Force CSS animation restart via reflow when switching stages
        oldContentArea.classList.remove("half-content-fade");
        balContentArea.classList.remove("half-content-fade");
        void oldContentArea.offsetWidth;
        oldContentArea.classList.add("half-content-fade");
        balContentArea.classList.add("half-content-fade");

        // Populate "The Old Way" (left half) HTML
        oldContentArea.innerHTML = `
            <h3 class="half-title">${s.oldTitle}</h3>
            <p class="half-desc">${s.oldDesc}</p>
            <div class="artifact-box">
                ${s.oldLines.map((line) => `
                    <div class="artifact-line">
                        <span>${line.left}</span>
                        <span class="${line.err ? "err-highlight" : ""}">${line.right}</span>
                    </div>
                `).join("")}
            </div>
        `;

        // Populate "The Balanced Way" (right half) HTML
        balContentArea.innerHTML = `
            <h3 class="half-title">${s.balTitle}</h3>
            <p class="half-desc">${s.balDesc}</p>
            <div class="artifact-box">
                ${s.balLines.map((line) => `
                    <div class="artifact-line">
                        <span>${line.left}</span>
                        <span class="${line.ok ? "ok-highlight" : ""}">${line.right}</span>
                    </div>
                `).join("")}
            </div>
        `;
    }

    // 4. EVENT LISTENERS & INITIALIZATION
    railBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            // Reset active state and ARIA attributes across all step tabs
            railBtns.forEach((b) => {
                b.classList.remove("active");
                b.setAttribute("aria-selected", "false");
            });

            // Activate clicked tab and render its comparison stage
            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");
            renderStage(Number(btn.dataset.step));
        });
    });

    // Render stage 01 ("Logging the bill") by default on page load
    renderStage(0);
});

/* ==========================================================================
   04 / USE CASES SECTION INTERACTION
   - First item (01 Roommates) is open by default on load
   - Clicking any item closes the first and all other items, opening only the clicked one
   ========================================================================== */
(() => {
    const ucItems = document.querySelectorAll("#use-cases .uc-item");
    if (!ucItems.length) return;

    const setItemState = (item, isOpen) => {
        item.classList.toggle("active", isOpen);
        const trigger = item.querySelector(".uc-item-trigger");
        const arrow = item.querySelector(".uc-item-arrow");
        if (trigger) trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
        if (arrow) arrow.textContent = isOpen ? "→" : "↗";
    };

    // Open only the first item by default
    ucItems.forEach((item, index) => setItemState(item, index === 0));

    ucItems.forEach((item) => {
        const trigger = item.querySelector(".uc-item-trigger");
        if (!trigger) return;

        trigger.addEventListener("click", () => {
            const isCurrentlyOpen = item.classList.contains("active");

            // Close all items (including the first item)
            ucItems.forEach((otherItem) => setItemState(otherItem, false));

            // Open the clicked item if it wasn't already open
            if (!isCurrentlyOpen) {
                setItemState(item, true);
            }
        });
    });
})();

// FAQ SECTION
const faqItems = document.querySelectorAll('#faq .faq-item');

const openFaqItem = (item) => {
    const wrapper = item.querySelector('.faq-answer-wrapper');
    const button = item.querySelector('.faq-question');
    item.classList.add('active');
    if (button) button.setAttribute('aria-expanded', 'true');
    if (wrapper) wrapper.style.maxHeight = wrapper.scrollHeight + 'px';
};

const closeFaqItem = (item) => {
    const wrapper = item.querySelector('.faq-answer-wrapper');
    const button = item.querySelector('.faq-question');
    item.classList.remove('active');
    if (button) button.setAttribute('aria-expanded', 'false');
    if (wrapper) wrapper.style.maxHeight = '0px';
};

// Set initial height for the default open item
faqItems.forEach((item) => {
    if (item.classList.contains('active')) {
        openFaqItem(item);
    }
});

// Smooth toggle on click
faqItems.forEach((item) => {
    const button = item.querySelector('.faq-question');

    button.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');

        faqItems.forEach((otherItem) => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                closeFaqItem(otherItem);
            }
        });

        if (!isOpen) {
            openFaqItem(item);
        } else {
            closeFaqItem(item);
        }
    });
});

// Keep open item height accurate when resizing between breakpoints
window.addEventListener('resize', () => {
    faqItems.forEach((item) => {
        if (item.classList.contains('active')) {
            const wrapper = item.querySelector('.faq-answer-wrapper');
            if (wrapper) wrapper.style.maxHeight = wrapper.scrollHeight + 'px';
        }
    });
});

// GET STARTED INTERACTIONS
document.addEventListener('DOMContentLoaded', () => {
    const ctaBtn = document.getElementById('gs-create-group-btn');

    if (ctaBtn) {
        ctaBtn.addEventListener('click', (e) => {
            // Replace '#signup' with your actual signup or create-group URL
            if (ctaBtn.getAttribute('href') === '#signup') {
                e.preventDefault();
                console.log('BalanceSplitter: Create your first group clicked');
            }
        });
    }
});


// NAVBAR: SMOOTH SCROLL & ACTIVE SECTION UNDERLINE
document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll('nav a[href^="#"], .navbar a[href^="#"], header a[href^="#"]');
    if (!navLinks.length) return;

    // Collect only sections that match a navbar link's href
    const sectionMap = Array.from(navLinks)
        .map((link) => {
            const id = link.getAttribute("href");
            if (!id || id === "#") return null;
            const section = document.querySelector(id);
            return section ? { link, section } : null;
        })
        .filter(Boolean);

    // Optional: adjust this number if your navbar is fixed/sticky
    const header = document.querySelector("header, .navbar");
    const getOffset = () => (header ? header.offsetHeight : 0);

    // Forced smooth scroll to target Y position
    function smoothScrollTo(targetY, duration = 600) {
        const startPosition = window.scrollY;
        const distance = targetY - startPosition;
        let startTime = null;

        function scrollStep(currentTime) {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Smooth ease-out curve
            const ease = 1 - Math.pow(1 - progress, 3);

            window.scrollTo(0, startPosition + distance * ease);

            if (progress < 1) {
                requestAnimationFrame(scrollStep);
            }
        }

        requestAnimationFrame(scrollStep);
    }

    // 1. Smooth scroll on navbar link click
    sectionMap.forEach(({ link, section }) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();

            const targetY =
                section.getBoundingClientRect().top + window.scrollY - getOffset();

            smoothScrollTo(Math.max(0, targetY), 600);

            // Update active class immediately on click
            navLinks.forEach((l) => l.classList.remove("active"));
            link.classList.add("active");
        });
    });

    // 2. Highlight active navbar link based on visible section
    function updateActiveNavLink() {
        const scrollPos = window.scrollY + getOffset() + 120;
        let activeItem = null;

        sectionMap.forEach((item) => {
            const top = item.section.offsetTop;
            const bottom = top + item.section.offsetHeight;
            if (scrollPos >= top && scrollPos < bottom) {
                activeItem = item;
            }
        });

        navLinks.forEach((l) => l.classList.remove("active"));
        if (activeItem) {
            activeItem.link.classList.add("active");
        }
    }

    window.addEventListener("scroll", updateActiveNavLink, { passive: true });
    window.addEventListener("resize", updateActiveNavLink);
    updateActiveNavLink();
});