// dropboxService.js (на бэкенде, который будет развернут на Render)
const { Dropbox } = require('dropbox');

// Токен берем из переменных окружения (Environment Variables на Render)
const dbx = new Dropbox({ accessToken: process.env.DROPBOX_ACCESS_TOKEN });

// 1. Проверка подключения (тестовый запрос)
async function testConnection() {
  try {
    const response = await dbx.usersGetCurrentAccount();
    console.log('Connected to Dropbox as:', response.result.name.display_name);
  } catch (error) {
    console.error('Dropbox connection error:', error);
  }
}

// 2. Загрузка файла (например, сохранения игры)
async function uploadSaveFile(fileContent, fileName) {
  try {
    const response = await dbx.filesUpload({
      path: `/${fileName}`, // путь внутри папки приложения
      contents: fileContent, // строка или Buffer
      mode: { '.tag': 'overwrite' } // перезаписать, если файл существует
    });
    console.log('File uploaded:', response.result.path_display);
    return response.result;
  } catch (error) {
    console.error('Upload error:', error);
  }
}

// 3. Скачивание файла (например, загрузка сохранения)
async function downloadSaveFile(fileName) {
  try {
    const response = await dbx.filesDownload({ path: `/${fileName}` });
    // В Node.js содержимое файла доступно в response.result.fileBinary
    // (или fileBlob в браузере, но мы на сервере)
    return response.result.fileBinary;
  } catch (error) {
    console.error('Download error:', error);
  }
}

// 4. Список файлов в папке (например, список сохранений)
async function listSaveFiles() {
  try {
    const response = await dbx.filesListFolder({ path: '' });
    return response.result.entries.filter(entry => entry['.tag'] === 'file');
  } catch (error) {
    console.error('List error:', error);
  }
}