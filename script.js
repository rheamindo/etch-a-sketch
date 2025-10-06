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
    let opacity = 0;
    square.addEventListener('mouseover', () => {
      opacity += 0.1;
      square.style.backgroundColor = `rgba(0, 0, 0, ${opacity})`;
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