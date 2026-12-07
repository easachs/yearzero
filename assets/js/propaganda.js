const notices = document.querySelectorAll('.poster-container');
for (const notice of notices) {
    const button = notice.querySelector('button');
    const poster = notice.querySelector('img');
    button.hidden = false;
    button.addEventListener('click', () => {
        const swapped = button.getAttribute('aria-pressed') === 'true';
        poster.src = swapped ? poster.src.replace('/resistance/', '/propaganda/') :
            poster.src.replace('/propaganda/', '/resistance/');
        poster.alt = swapped ? notice.dataset.official : notice.dataset.intercepted;
        button.setAttribute('aria-pressed', String(!swapped));
    });
}
