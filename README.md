# LIFEEST Landing Page

Одностраничный сайт-визитка для проекта LIFEEST — геймифицированного мобильного приложения для ментального здоровья.

## Структура

- `index.html` — основная страница лендинга.
- `assets/css/styles.css` — стили (адаптивная вёрстка, современный минималистичный дизайн).
- `assets/js/main.js` — плавный скролл и логика формы листа ожидания.

## Запуск

Проект — статический, можно открыть файл `index.html` напрямую в браузере (двойной клик или через контекстное меню “Открыть с помощью браузера”).

Для более корректной работы `fetch` (конфигурация интеграции с Google Sheets / Mailchimp) рекомендуется запускать через локальный сервер, например:

```bash
python -m http.server 8000
```

и перейти в браузере по адресу `http://localhost:8000`.

## Интеграция формы с Google Sheets

1. Создайте таблицу в Google Sheets и запомните её ID.
2. В Google Apps Script создайте новый скрипт с содержимым:

```js
function doPost(e) {
  const sheet = SpreadsheetApp.openById('SPREADSHEET_ID').getSheetByName('Лист1');
  const data = JSON.parse(e.postData.contents);
  sheet.appendRow([new Date(), data.email]);
  return ContentService.createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Замените `SPREADSHEET_ID` на ID вашей таблицы.
4. Опубликуйте скрипт как веб-приложение (Deploy → New deployment → Web app) с правами “Anyone with the link”.
5. Вставьте сгенерированный URL вместо плейсхолдера `YOUR_SCRIPT_ID` в `assets/js/main.js` в переменной `endpointUrl`.

После этого все отправки формы будут складываться в таблицу Google Sheets.

