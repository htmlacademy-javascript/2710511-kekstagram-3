const picturesContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture');

function renderPictures(pictures) {
  const fragment = document.createDocumentFragment();

  pictures.forEach((picture) => {
    const pictureElement = pictureTemplate.content
      .querySelector('.picture')
      .cloneNode(true);

    const image = pictureElement.querySelector('.picture__img');
    image.src = picture.url;
    image.alt = picture.description;

    pictureElement.querySelector('.picture__likes').textContent =
      picture.likes;

    pictureElement.querySelector('.picture__comments').textContent =
      picture.comments.length;

    fragment.appendChild(pictureElement);
  });

  picturesContainer.appendChild(fragment);
}

export { renderPictures };

