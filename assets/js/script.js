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
const shirtPreview = document.getElementById('shirt-preview');
const shirtProductImage = shirtPreview.querySelector('.shirt-product-image');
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

document.querySelectorAll('[data-garment-colour]').forEach((button) => {
    button.addEventListener('click', () => {
        if (button.disabled || button.dataset.available === 'false') return;

        document.querySelectorAll('[data-garment-colour]').forEach((item) => {
            item.classList.remove('active');
            item.setAttribute('aria-pressed', 'false');
        });

        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');
        shirtPreview.dataset.colour = button.dataset.garmentColour;
        shirtProductImage.src = button.dataset.image;
        shirtProductImage.alt = `${button.dataset.name} T-shirt product photo`;
        selectedColourName.textContent = button.dataset.name;
        updateGarmentName(button.dataset.name);
    });
});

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

    const inkSwatch = document.querySelector('[data-garment-colour="ink"]');
    document.querySelectorAll('[data-garment-colour]').forEach((item) => {
        const isInk = item === inkSwatch;
        item.classList.toggle('active', isInk);
        item.setAttribute('aria-pressed', String(isInk));
    });
    shirtPreview.dataset.colour = 'ink';
    shirtProductImage.src = inkSwatch.dataset.image;
    shirtProductImage.alt = 'Plain black T-shirt product photo';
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

const stockFilter = document.getElementById('stock-filter');
const sizeFilter = document.getElementById('size-filter');
const colourFilter = document.getElementById('colour-filter');
const productCards = [...document.querySelectorAll('.product-card')];
const filterEmptyState = document.getElementById('filter-empty-state');

function filterProducts() {
    const onlyInStock = stockFilter.getAttribute('aria-pressed') === 'true';
    const selectedSize = sizeFilter.value;
    const selectedColour = colourFilter.value;
    let visibleProducts = 0;

    productCards.forEach((card) => {
        const colours = card.dataset.colours.split(',');
        const sizes = card.dataset.sizes.split(',');
        const matchesStock = !onlyInStock || card.dataset.inStock === 'true';
        const matchesSize = selectedSize === 'all' || sizes.includes(selectedSize);
        const matchesColour = selectedColour === 'all' || colours.includes(selectedColour);
        const shouldShow = matchesStock && matchesSize && matchesColour;

        card.hidden = !shouldShow;
        if (shouldShow) visibleProducts += 1;
    });

    filterEmptyState.hidden = visibleProducts > 0;
}

stockFilter.addEventListener('click', () => {
    const isPressed = stockFilter.getAttribute('aria-pressed') === 'true';
    stockFilter.setAttribute('aria-pressed', String(!isPressed));
    filterProducts();
});

sizeFilter.addEventListener('change', filterProducts);
colourFilter.addEventListener('change', filterProducts);

document.querySelectorAll('.shop-button').forEach((button) => {
    button.addEventListener('click', () => {
        const card = button.closest('.product-card');
        const name = card.querySelector('h3').textContent;
        const size = card.querySelector('select').value;
        showToast(`${name} added — ${size}`);
    });
});

const revealElements = document.querySelectorAll('.shop-heading, .product-card');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => {
        element.classList.add('reveal-pending');
        revealObserver.observe(element);
    });
}