function showMessage(template, buttonClass) {
  const message = template.content.cloneNode(true);
  const messageElement = message.querySelector('section');
  const closeButton = message.querySelector(buttonClass);

  document.body.append(message);

  function closeMessage() {
    messageElement.remove();
    document.removeEventListener('keydown', onEscape);
    document.removeEventListener('click', onDocumentClick);
  }

  function onEscape(evt) {
    if (evt.key === 'Escape') {
      closeMessage();
    }
  }

  function onDocumentClick(evt) {
    if (!messageElement.contains(evt.target)) {
      closeMessage();
    }
  }

  closeButton.addEventListener('click', closeMessage);
  document.addEventListener('keydown', onEscape);
  document.addEventListener('click', onDocumentClick);
}

function showSuccessMessage() {
  const template = document.querySelector('#success');
  showMessage(template, '.success__button');
}

function showErrorMessage() {
  const template = document.querySelector('#error');
  showMessage(template, '.error__button');
}

export { showSuccessMessage, showErrorMessage };
