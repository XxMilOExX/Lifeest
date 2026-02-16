// Плавный скролл для ссылок-якорей (на случай старых браузеров без native smooth)
document.addEventListener('click', (event) => {
  const target = event.target.closest('a[href^="#"]');
  if (!target) return;

  const href = target.getAttribute('href');
  if (!href || href === '#') return;

  const el = document.querySelector(href);
  if (!el) return;

  event.preventDefault();
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Обработка формы листа ожидания
const waitlistForm = document.getElementById('waitlist-form');
const emailInput = document.getElementById('email');
const formMessage = document.getElementById('form-message');

if (waitlistForm && emailInput && formMessage) {
  waitlistForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    if (!email) {
      formMessage.textContent = 'Пожалуйста, введите email.';
      formMessage.className = 'form-message error';
      return;
    }

    formMessage.textContent = 'Отправляем…';
    formMessage.className = 'form-message';

    try {
      // Вариант 1: Google Sheets через Apps Script
      // Создайте веб-приложение в Google Apps Script и укажите здесь его URL.
      //
      // Пример скрипта (в Apps Script):
      //
      // function doPost(e) {
      //   const sheet = SpreadsheetApp.openById('SPREADSHEET_ID').getSheetByName('Лист1');
      //   const data = JSON.parse(e.postData.contents);
      //   sheet.appendRow([new Date(), data.email]);
      //   return ContentService.createTextOutput(JSON.stringify({ status: 'ok' }))
      //     .setMimeType(ContentService.MimeType.JSON);
      // }
      //
      // После деплоя замените URL ниже:

      const endpointUrl = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec'; // TODO: заменить на реальный URL

      // Если пока нет бэкенда — можно временно закомментировать fetch
      // и просто показывать сообщение “заявка сохранена локально”.

      if (endpointUrl.includes('YOUR_SCRIPT_ID')) {
        // Заглушка на время разработки
        console.log('[LIFEEST] Email для листа ожидания:', email);
        formMessage.textContent = 'Спасибо! Мы сохраним ваш email и сообщим о запуске.';
        formMessage.className = 'form-message success';
        waitlistForm.reset();
        return;
      }

      const res = await fetch(endpointUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        throw new Error('Request failed');
      }

      const data = await res.json().catch(() => ({}));
      if (data.status === 'ok' || !data.status) {
        formMessage.textContent = 'Спасибо! Мы добавили вас в лист ожидания.';
        formMessage.className = 'form-message success';
        waitlistForm.reset();
      } else {
        throw new Error('Bad status');
      }
    } catch (err) {
      console.error(err);
      formMessage.textContent = 'Не удалось отправить заявку. Попробуйте ещё раз позже.';
      formMessage.className = 'form-message error';
    }
  });
}

