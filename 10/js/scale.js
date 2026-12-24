const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const scaleInput = document.querySelector('.scale__control--value');
const imagePreview = document.querySelector('.img-upload__preview img');

const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;

let currentScale = 100;

function updateScale() {
  scaleInput.value = `${currentScale}%`;
  imagePreview.style.transform = `scale(${currentScale / 100})`;
}

smallerButton.addEventListener('click', () => {
  if (currentScale > SCALE_MIN) {
    currentScale -= SCALE_STEP;
    updateScale();
  }
});

biggerButton.addEventListener('click', () => {
  if (currentScale < SCALE_MAX) {
    currentScale += SCALE_STEP;
    updateScale();
  }
});

function resetScale() {
  currentScale = 100;
  updateScale();
}

export { updateScale, resetScale };
