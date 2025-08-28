const saveOptions = () => {
    const selected = document.querySelector('input[name="mode"]:checked').value;

    chrome.storage.sync.set(
        { mode: selected },
        () => {
            // Update status to let user know options were saved.
            const status = document.getElementById('status');
            status.textContent = 'Options saved.';
            setTimeout(() => {
                status.textContent = '';
            }, 750);
        }
    );
};

// Restores select box and checkbox state using the preferences
// stored in chrome.storage.
const restoreOptions = () => {
    chrome.storage.sync.get(
        { mode: 'remove' },
        (items) => {
            document.querySelector(`input[name="mode"][value="${items.mode}"]`).checked = true;
        }
    );
};

document.addEventListener('DOMContentLoaded', restoreOptions);
document.getElementById('save').addEventListener('click', saveOptions);
