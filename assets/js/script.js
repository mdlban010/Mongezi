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
        // Theme switching still works when storage is unavailable.
    }
}

applyTheme(getSavedTheme() || getPreferredTheme());

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    });
}

const printArt = document.getElementById('print-art');
const printText = document.getElementById('print-text');
const printUpload = document.getElementById('print-upload');
const textInput = document.getElementById('shirt-text');
const uploadInput = document.getElementById('artwork-upload');
const previewGarmentName = document.getElementById('preview-garment-name');
const selectedColourName = document.getElementById('selected-colour-name');
let selectedSize = 'M';

const artworkSymbols = {
    wave: '≈',
    smile: '☻',
    flower: '✿',
    star: '★'
};

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('visible');
    window.clearTimeout(showToast.timeout);
    showToast.timeout = window.setTimeout(() => toast.classList.remove('visible'), 2200);
}

function updateGarmentName(colourName) {
    previewGarmentName.textContent = `${colourName || selectedColourName.textContent} / ${selectedSize}`;
}

document.querySelectorAll('.artwork-option').forEach((button) => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.artwork-option').forEach((item) => item.classList.remove('active'));
        button.classList.add('active');
        printUpload.style.display = 'none';
        printUpload.removeAttribute('src');
        printArt.style.display = 'block';
        printArt.textContent = artworkSymbols[button.dataset.art];
    });
});

textInput.addEventListener('input', () => {
    printText.textContent = textInput.value;
});

uploadInput.addEventListener('change', () => {
    const file = uploadInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        printArt.style.display = 'none';
        printUpload.src = reader.result;
        printUpload.style.display = 'block';
    };
    reader.readAsDataURL(file);
});

document.querySelectorAll('.size-options button').forEach((button) => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.size-options button').forEach((item) => item.classList.remove('active'));
        button.classList.add('active');
        selectedSize = button.dataset.size;
        updateGarmentName();
    });
});

document.getElementById('reset-design').addEventListener('click', () => {
    textInput.value = '';
    printText.textContent = '';
    printUpload.removeAttribute('src');
    printUpload.style.display = 'none';
    printArt.style.display = 'block';
    printArt.textContent = artworkSymbols.wave;
    uploadInput.value = '';

    document.querySelectorAll('.artwork-option').forEach((item, index) => {
        item.classList.toggle('active', index === 0);
    });

    selectedColourName.textContent = 'Ink';

    document.querySelectorAll('.size-options button').forEach((item) => {
        item.classList.toggle('active', item.dataset.size === 'M');
    });
    selectedSize = 'M';
    updateGarmentName('Ink');
});

document.getElementById('add-custom').addEventListener('click', () => {
    showToast(`Custom T-shirt added — ${selectedSize} / ${selectedColourName.textContent}`);
});

document.querySelectorAll('.shop-button').forEach((button) => {
    button.addEventListener('click', () => {
        const card = button.closest('.product-card');
        const name = card.querySelector('h3').textContent;
        const size = card.querySelector('select').value;
        showToast(`${name} added — ${size}`);
    });
});