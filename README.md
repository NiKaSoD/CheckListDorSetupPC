# Сборка ПК — пошаговая инструкция

Статический сайт (HTML + CSS + JS, без бэкенда): сборка, подключение к материнской плате, обновление и настройка BIOS, установка Windows 11, драйверы, тесты. Чеклист сохраняет прогресс в браузере (localStorage).

Сборка: Ryzen 7 9800X3D · MSI PRO B850-S WIFI6E · RTX 5070 Shadow 3X OC · DDR5-6000 2×16 ГБ · Kingston KC3000 1 ТБ · СЖО 360 мм · FSP VITA GM 850W · Zalman Z10 Plus · Samsung Odyssey G6.

## Файлы
- `index.html` — все разделы
- `style.css` — оформление
- `app.js` — навигация, чеклист, интерактивная схема платы

## Публикация на GitHub Pages
1. Создайте репозиторий на GitHub и загрузите в корень три файла (`index.html`, `style.css`, `app.js`) и этот README.
2. Settings → Pages → Build and deployment → Source: **Deploy from a branch**.
3. Branch: `main`, папка `/ (root)` → Save.
4. Через 1–2 минуты сайт будет доступен по адресу `https://<ваш-логин>.github.io/<имя-репозитория>/`.

Локально можно просто открыть `index.html` в браузере.
