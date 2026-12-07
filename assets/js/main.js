const fragmentIds = ['fragment_01', 'fragment_02', 'fragment_03', 'fragment_04'];

function hasFragment(id) {
    try {
        if (localStorage.getItem(id) === 'true') return true;
    } catch {
        // Session state can also bridge a page navigation.
    }
    try {
        return sessionStorage.getItem(id) === 'true';
    } catch {
        return false;
    }
}

function recoverFragment(id, message) {
    const alreadyRecovered = hasFragment(id);
    try {
        localStorage.setItem(id, 'true');
    } catch {
        try {
            sessionStorage.setItem(id, 'true');
        } catch {
            const status = document.querySelector('#fragment-status');
            status.textContent = 'The fragment was found. This browser has disabled storage, so it cannot be filed.';
            return false;
        }
    }
    if (!alreadyRecovered) {
        document.querySelector('#fragment-status').textContent = message;
    }
    return true;
}

document.addEventListener('DOMContentLoaded', () => {
    const archive = document.querySelector('#memories');
    if (archive) {
        const count = fragmentIds.filter(hasFragment).length;
        archive.hidden = count === 0;
        document.querySelector('#fragment-count').textContent = `${count}/${fragmentIds.length}`;
    }
});
