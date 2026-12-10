const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;

function getSavedTheme() {
    try {
        return localStorage.getItem('theme');
    } catch (error) {
        return null;
    }
}

function getPreferredTheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
}

function applyTheme(selectedTheme) {
    root.dataset.theme = selectedTheme;

    if (themeToggle) {
        themeToggle.classList.toggle('theme-dark', selectedTheme === 'dark');
        themeToggle.classList.toggle('theme-light', selectedTheme === 'light');
        themeToggle.setAttribute('aria-pressed', String(selectedTheme === 'dark'));
        themeToggle.setAttribute('title', `Switch to ${selectedTheme === 'dark' ? 'light' : 'dark'} theme`);
    }

    try {
        localStorage.setItem('theme', selectedTheme);
    } catch (error) {
        // The theme still works when browser storage is unavailable.
    }
}

const initialTheme = getSavedTheme() || getPreferredTheme();
applyTheme(initialTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
    });
}