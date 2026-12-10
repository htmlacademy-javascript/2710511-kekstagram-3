import { createPhotos } from './data.js';
import { renderPictures } from './pictures.js';
import './form.js';

const arrPhotos = [];

for (let i = 0; i < 25; i++) {
  arrPhotos.push(createPhotos());
}

renderPictures(arrPhotos);
