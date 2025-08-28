chrome.storage.sync.get({ mode: 'remove' }).then(options => {
    const mode = options.mode;
    const observer = new MutationObserver(() => {
        const navi = document.querySelector('div[role="navigation"] div[role="list"]');
        if (!navi) {
            return;
        }
        const first = navi.firstChild;
        if (first.querySelector('span').innerText == 'AI Mode') {
            if (mode == 'remove') {
                first.remove();
            }
            if (mode == 'move') {
                first.style.order = '99';
            }
        }
        observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
});