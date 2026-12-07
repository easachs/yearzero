const files = [...document.querySelectorAll('.classified-file')];
const accessForm = document.querySelector('#omega-form');
const accessStatus = document.querySelector('#omega-status');
let omegaAccess = false;

accessForm.hidden = false;
accessForm.addEventListener('submit', event => {
    event.preventDefault();
    omegaAccess = new FormData(accessForm).get('clearance').trim().toLowerCase() === 'virtue';
    accessStatus.textContent = omegaAccess ? 'Omega files available.' : 'The clearance word does not match the seal.';
});

for (const file of files) {
    const control = file.querySelector('button');
    const content = file.querySelector('.file-content');
    const status = file.querySelector('.decrypt-status');
    control.hidden = false;
    control.addEventListener('click', () => {
        if (file.querySelector('.classification').textContent.includes('OMEGA') && !omegaAccess) {
            status.textContent = 'Omega clearance required.';
            return;
        }

        content.classList.remove('encrypted');
        content.removeAttribute('inert');
        control.setAttribute('aria-expanded', 'true');
        control.textContent = 'Record decrypted';
        control.disabled = true;
        status.textContent = '';
        file.classList.add('declassified');

        if (files.every(record => record.classList.contains('declassified'))) {
            recoverFragment('fragment_02', 'Fragment 02 recovered: Neural Archive.');
        }
    });
}
