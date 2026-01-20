const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  const html = `
    <!DOCTYPE html>
    <html lang="ru">
    <head>
        <meta charset="UTF-8">
        <title>Microsoft Azure</title>
    </head>
    <body>
        <h1>Студент: Александр Игоревич Торчинский, 4-й курс</h1>
        <p>Предмет: Облачные технологии и использование Microsoft Azure при разработке приложений</p>
        <p><a href="/time">Посмотреть серверное время</a></p>
    </body>
    </html>
  `;
  res.send(html);
});

app.get('/time', (req, res) => {
  const now = new Date().toLocaleString('ru-RU', {
    timeZone: 'Asia/Yekaterinburg',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  res.send(`<h2>Текущее серверное время: ${now}</h2><p><a href="/">← Назад</a></p>`);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});