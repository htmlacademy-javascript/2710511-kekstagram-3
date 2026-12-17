import { createPhotos } from './data.js';
import { renderPictures } from './pictures.js';
import { updateScale } from './scale.js';
import './form.js';
import './effects.js';

const arrPhotos = [];

for (let i = 0; i < 25; i++) {
  arrPhotos.push(createPhotos());
}

renderPictures(arrPhotos);
updateScale();
