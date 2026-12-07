const recovered = fragmentIds.filter(hasFragment);
document.querySelector('#no-fragments-message').hidden = recovered.length > 0;
document.querySelector('#archive-complete').hidden = recovered.length !== fragmentIds.length;
document.querySelector('#recovery-count').textContent = `${recovered.length} of ${fragmentIds.length} fragments recovered`;

for (const id of recovered) {
    const fragment = document.getElementById(id);
    fragment.hidden = false;
    fragment.open = location.hash === `#${id}`;
}
