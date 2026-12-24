const dataErrorTemplate = document.querySelector('#data-error');

function showError() {
  const errorElement = dataErrorTemplate.content.cloneNode(true);

  document.body.append(errorElement);

  setTimeout(() => {
    document.querySelector('.data-error').remove();
  }, 5000);
}

export { showError };
