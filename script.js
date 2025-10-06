const container = document.getElementById('container');
const resetBtn = document.getElementById('resetBtn');

// Default grid size
let gridSize = 16;

function createGrid(size) {
  container.innerHTML = '';
  const squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement('div');
    square.classList.add('square');
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    // Hover effect (darkens progressively)
    square.addEventListener('mouseover', () => {
    let currentOpacity = parseFloat(square.style.opacity) || 0;
    if (currentOpacity < 1) {
        currentOpacity += 0.1;
        square.style.opacity = currentOpacity;
    }

    if (!square.style.backgroundColor) {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    }
    });

    container.appendChild(square);
  }
}

resetBtn.addEventListener('click', () => {
  let newSize = prompt('Enter new grid size (1-100):');
  newSize = parseInt(newSize);
  if (newSize && newSize > 0 && newSize <= 100) {
    createGrid(newSize);
  } else {
    alert('Please enter a number between 1 and 100.');
  }
});

createGrid(gridSize);