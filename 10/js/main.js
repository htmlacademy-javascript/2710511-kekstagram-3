import { getData } from './api.js';
import { showError } from './show-error.js';
import { renderPictures } from './pictures.js';
import { updateScale } from './scale.js';
import './form.js';
import './effects.js';

getData()
  .then((photos) => {
    renderPictures(photos);
  })
  .catch(() => {
    showError();
  });

updateScale();
