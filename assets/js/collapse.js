const override = document.querySelector('#report-override');
const overrideResult = document.querySelector('#report-result');
const originalEntry = document.querySelector('.corrupted');

function restoreReport() {
    recoverFragment('fragment_01', 'Fragment 01 recovered: Collapse Record.');
    originalEntry.querySelector('.timestamp').textContent = '2029-06-01 00:00';
    originalEntry.classList.remove('corrupted');
    overrideResult.textContent = 'Original timestamp restored. Fragment 01 is available in recovered records.';
}

if (hasFragment('fragment_01')) restoreReport();

override.hidden = false;
override.addEventListener('submit', event => {
    event.preventDefault();
    if (new FormData(override).get('override').trim().toLowerCase() === 'truth') {
        restoreReport();
    } else {
        overrideResult.textContent = 'No match in the broadcast footer.';
    }
});
