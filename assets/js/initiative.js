const intakeForm = document.querySelector('#intake-form');
const intakeResult = document.querySelector('#intake-result');
const enforcerLink = document.querySelector('#enforcer-link');

enforcerLink.hidden = !hasFragment('fragment_04');
intakeForm.hidden = false;
intakeForm.addEventListener('submit', event => {
    event.preventDefault();
    const roomCount = new FormData(intakeForm).get('room-count').trim();
    if (roomCount === '23') {
        const stored = recoverFragment('fragment_04', 'Fragment 04 recovered. The night clerk left a statement.');
        intakeResult.textContent = stored ? 'Discrepancy recorded. Attached statement restored.' :
            'Discrepancy recorded. This terminal could not file the statement.';
        enforcerLink.hidden = !stored;
    } else {
        intakeResult.textContent = 'The room record does not match. Check the lights-out entry.';
    }
});
