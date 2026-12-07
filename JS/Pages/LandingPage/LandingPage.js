const totalBill = 186.00;

const items = {
    baati: { label: 'BAATI', unitPrice: 120.00 / 4 },
    lassi: { label: 'LASSI', unitPrice: 42.00 / 3 },
    chai: { label: 'CHAI', unitPrice: 24.00 / 4 }
};

const members = [
    { name: 'JAY', prefix: ' · YOU', isPayer: false, ordered: ['baati', 'lassi', 'chai'] },
    { name: 'TANMAY', prefix: '', isPayer: false, ordered: ['baati', 'lassi', 'chai'] },
    { name: 'RAHUL', prefix: '', isPayer: false, ordered: ['baati', 'lassi', 'chai'] },
    { name: 'RIYANSHI', prefix: ' · PAID', isPayer: true, ordered: ['baati', 'chai'] }
];

const membersListEl = document.getElementById('members-list');
const owedAmountEl = document.getElementById('owed-amount');
const buttons = document.querySelectorAll('.split-btn');

function renderSplit(mode) {
    let payerShare = 0;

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

    const owedToPayer = totalBill - payerShare;
    owedAmountEl.textContent = `+${owedToPayer.toFixed(2)}`;
}

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderSplit(btn.dataset.mode);
    });
});

renderSplit('item');