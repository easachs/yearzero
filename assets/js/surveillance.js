const map = document.querySelector('.sector-markers');
const operatorStatus = document.querySelector('#operator-status');
const sectorNames = {
    1: 'Municipal relay',
    2: 'Transit cameras',
    3: 'Schools circuit',
    4: 'Intake circuit',
    5: 'Housing relay',
    6: 'District office',
    7: 'Patrol dispatch',
    8: 'Identity register',
    9: 'Unattended relay'
};
let handoff = [];

map.addEventListener('click', event => {
    const selected = event.target.closest('[data-sector]');
    if (!selected) return;

    const sector = selected.dataset.sector;
    for (const marker of map.querySelectorAll('[data-sector]')) {
        marker.setAttribute('aria-pressed', String(marker === selected));
    }
    handoff = [...handoff.slice(-2), sector];

    if (handoff.join('') === '159') {
        recoverFragment('fragment_03', 'Fragment 03 recovered: Safety Band Recording.');
        operatorStatus.textContent = 'Operator handoff replayed. A Safety Band recording was recovered.';
        handoff = [];
    } else {
        operatorStatus.textContent = `Sector ${sector} · ${sectorNames[sector]}. Last contacts: ${handoff.join(' / ')}.`;
    }
});
