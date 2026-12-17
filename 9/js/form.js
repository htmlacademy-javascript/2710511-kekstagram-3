import { resetScale } from './scale.js';
import { resetEffect } from './effects.js';
const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const cancelButton = document.querySelector('.img-upload__cancel');
const hashtagsInput = document.querySelector('.text__hashtags');

uploadInput.addEventListener('change', () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
});


cancelButton.addEventListener('click', () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadForm.reset();
  uploadInput.value = '';
  resetScale();
  resetEffect();
});

document.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape') {
    uploadOverlay.classList.add('hidden');
    document.body.classList.remove('modal-open');

    uploadForm.reset();
    uploadInput.value = '';
    resetScale();
    resetEffect();
  }
});


const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--error',
  errorTextParent: 'img-upload__field-wrapper',
});

function validateHashtags(value) {
  const hashtags = value.toLowerCase().trim().split(/\s+/);

  if (hashtags.length > 5) {
    return false;
  }

  const hashtagPattern = /^#[a-zа-яё0-9]{1,19}$/i;

  if (!hashtags.every((hashtag) => hashtagPattern.test(hashtag))) {
    return false;
  }

  return new Set(hashtags).size === hashtags.length;
}

pristine.addValidator(
  hashtagsInput,
  validateHashtags,
  'Неправильный формат хэштегов'
);

uploadForm.addEventListener('submit', (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
});
