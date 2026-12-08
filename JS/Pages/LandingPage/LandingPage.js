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
    { name: 'JAY', prefix: ' · YOU', isPayer: false, ordered: ['baati', 'lassi', 'chai'] },
    { name: 'TANMAY', prefix: '', isPayer: false, ordered: ['baati', 'lassi', 'chai'] },
    { name: 'RAHUL', prefix: '', isPayer: false, ordered: ['baati', 'lassi', 'chai'] },
    { name: 'RIYANSHI', prefix: ' · PAID', isPayer: true, ordered: ['baati', 'chai'] }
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
    const assigneesCycle = ["Alex", "Maya", "Leo", "Priya", "Everyone"];

    /* Sample Bill Line Items */
    const billItems = [
        { name: "Tonkotsu ramen", assignee: "Alex", price: 24.00 },
        { name: "Gyoza — shared", assignee: "Everyone", price: 12.00 },
        { name: "Karaage chicken", assignee: "Maya", price: 18.40 },
        { name: "Matcha parfait", assignee: "Leo", price: 9.80 },
        { name: "Extra noodles", assignee: "Priya", price: 6.20 },
        { name: "Green tea", assignee: "Everyone", price: 26.00 }
    ];

    /* Group Member Profiles */
    const baseMembers = [
        { name: "Alex", avatar: "A", bg: "bg-a" },
        { name: "Maya", avatar: "M", bg: "bg-b" },
        { name: "Leo", avatar: "L", bg: "bg-c" },
        { name: "Priya", avatar: "P", bg: "bg-d" }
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
        const totals = { Alex: 0, Maya: 0, Leo: 0, Priya: 0 };

        billItems.forEach((item) => {
            if (item.assignee === "Everyone") {
                const split = item.price / 4;
                totals.Alex += split;
                totals.Maya += split;
                totals.Leo += split;
                totals.Priya += split;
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