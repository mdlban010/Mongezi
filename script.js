// ---------- Data ----------
const colours = [
  { name: 'Black', hex: '#111111' },
  { name: 'White', hex: '#f5f5f5' },
  { name: 'Navy',  hex: '#1f2a44' },
  { name: 'Red',   hex: '#b3262d' },
];

const designs = [
  { name: 'Design 1', src: 'designs/design1.png' },
  { name: 'Design 2', src: 'designs/design2.png' },
  { name: 'Design 3', src: 'designs/design3.png' },
];

const sizes = ['S', 'M', 'L', 'XL'];

// ---------- State ----------
const state = {
  colour: colours[0],
  design: designs[0],
  size: sizes[1],
};

// ---------- Elements ----------
const colourBox = document.getElementById('colour-options');
const designBox = document.getElementById('design-options');
const sizeBox   = document.getElementById('size-options');
const canvas    = document.getElementById('shirt-canvas');
const ctx       = canvas.getContext('2d');

// ---------- Helpers ----------
function createOptionButtons(container, items, getLabel, key) {
  items.forEach(item => {
    const btn = document.createElement('button');
    btn.textContent = getLabel(item);
    btn.addEventListener('click', () => {
      state[key] = item;
      updateSelectedStyles(container, btn);
      drawPreview();
    });
    container.appendChild(btn);
  });

  // mark the default selection
  const buttons = container.querySelectorAll('button');
  const defaultIndex = items.indexOf(state[key]);
  buttons[defaultIndex].classList.add('selected');
}

function updateSelectedStyles(container, activeBtn) {
  container.querySelectorAll('button').forEach(b => b.classList.remove('selected'));
  activeBtn.classList.add('selected');
}

// ---------- Drawing>(placeholder) ----------
function drawPreview() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // placeholder "shirt": a coloured rectangle
  ctx.fillStyle = state.colour.hex;
  ctx.fillRect(100, 100, 400, 400);

  // placeholder text so you can see state changing
  ctx.fillStyle = '#888';
  ctx.font = '20px sans-serif';
  ctx.fillText(`${state.colour.name} / ${state.design.name} / ${state.size}`, 110, 90);

  console.log('Selected:', state.colour.name, state.design.name, state.size);
}

// ---------- Init ----------
createOptionButtons(colourBox, colours, c => c.name, 'colour');
createOptionButtons(designBox, designs, d => d.name, 'design');
createOptionButtons(sizeBox,   sizes,   s => s,      'size');
drawPreview();