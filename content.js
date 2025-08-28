const observer = new MutationObserver(() => {
    const navi = document.querySelector('div[role="navigation"] div[role="list"]');
    if (!navi) {
        return;
    }
    const first = navi.firstChild;
    if (first.querySelector('span').innerText == 'AI Mode') {
        first.style.order = '99';
    }
    observer.disconnect();
});
observer.observe(document.documentElement, { childList: true, subtree: true });
