export function hookSriSearch(inputEl, onSearch) {
    let t;
    inputEl.addEventListener('input', (e) => {
        clearTimeout(t);
        const q = e.target.value.trim();
        t = setTimeout(() => {
            if (q.length >= 2) onSearch(q);
        }, 350);
    });
}
