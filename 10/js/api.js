const GET_DATA_URL = 'https://32.javascript.htmlacademy.pro/kekstagram/data';

const SEND_DATA_URL = 'https://32.javascript.htmlacademy.pro/kekstagram';

async function getData() {
  const response = await fetch(GET_DATA_URL);

  if (!response.ok) {
    throw new Error('Не удалось загрузить фотографии');
  }

  return response.json();
}

async function sendData(body) {
  const response = await fetch(SEND_DATA_URL, {
    method: 'POST',
    body
  });

  if (!response.ok) {
    throw new Error('Не удалось отправить форму');
  }

  return response;
}

export { getData, sendData };
