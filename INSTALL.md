# Подробная инструкция по установке и запуску

## Шаг 1: Установка Node.js
1. Скачайте и установите Node.js версии 16 или выше с [официального сайта](https://nodejs.org/)
2. Проверьте установку:
```bash
node --version
npm --version
```

## Шаг 2: Настройка проекта
1. Скопируйте проект или создайте папку для него
2. Откройте терминал в папке проекта
3. Установите зависимости:
```bash
npm install
```

## Шаг 3: Создание Telegram бота
1. Откройте Telegram и найдите @BotFather
2. Отправьте команду `/newbot`
3. Укажите имя бота (например: "Instagram Video Copier")
4. Укажите username бота (должен заканчиваться на `bot`, например: `instacopy_bot`)
5. Скопируйте токен (выглядит как: `1234567890:ABCdefGHIjklMNOpqRSTUvwxYZ`)
6. Откройте файл `.env` в проекте и вставьте токен:
```
TELEGRAM_BOT_TOKEN=ваш_токен_здесь
```

## Шаг 4: Тестирование с мок-данными (рекомендуется сначала)
1. Убедитесь, что в `.env` установлено:
```
USE_MOCK=true
NODE_ENV=development
```
2. Запустите бота:
```bash
npm run dev
```
3. Найдите своего бота в Telegram и отправьте:
   - `/start` - приветственное сообщение
   - `https://www.instagram.com/username/` - тестовая ссылка

## Шаг 5: Настройка реального парсинга через Chrome

### Вариант A: Автоматический запуск Chrome (рекомендуется)
1. Установите в `.env`:
```
USE_MOCK=false
CHROME_HEADLESS=true
CHROME_USER_DATA_DIR=C:\\Users\\gprot\\AppData\\Local\\Google\\Chrome\\User Data
CHROME_PROFILE_DIR=Default
```
2. Убедитесь, что Chrome закрыт
3. Запустите бота:
```bash
npm run dev
```
4. Бот автоматически запустит Chrome в фоновом режиме

### Вариант B: Подключение к уже запущенному Chrome
1. Запустите Chrome с отладкой:
```bash
npm run chrome
```
ИЛИ вручную:
```
chrome.exe --remote-debugging-port=9222 --user-data-dir="C:\Users\gprot\AppData\Local\Google\Chrome\User Data"
```
2. Получите WebSocket URL:
   - Откройте `http://localhost:9222/json/version`
   - Скопируйте `webSocketDebuggerUrl`
3. Установите в `.env`:
```
USE_MOCK=false
CHROME_WS_ENDPOINT=ws://127.0.0.1:9222/devtools/browser/...
CHROME_HEADLESS=false
```
4. Запустите бота:
```bash
npm run dev
```

## Шаг 6: Авторизация в Instagram
1. Убедитесь, что в профиле Chrome (который используется ботом) вы авторизованы в Instagram
2. Откройте Chrome вручную и залогиньтесь в Instagram
3. Закройте Chrome
4. Запустите бота

## Шаг 7: Использование бота
1. Найдите бота в Telegram
2. Отправьте `/start` для инструкций
3. Отправьте ссылку на Instagram аккаунт в одном из форматов:

### Примеры запросов:
```
https://www.instagram.com/username/
```
Последние 30 видео

```
https://www.instagram.com/username/ + 50
```
Последние 50 видео

```
https://www.instagram.com/username/ + 12.04.2026-12.05.2026
```
Видео с 12.04.2026 по 12.05.2026

## Устранение неполадок

### Chrome не запускается
- Убедитесь, что Chrome установлен по пути: `C:\Program Files\Google\Chrome\Application\chrome.exe`
- Закройте все окна Chrome перед запуском бота
- Попробуйте запустить Chrome вручную с флагом `--remote-debugging-port=9222`

### Instagram требует вход
- Убедитесь, что вы авторизованы в Instagram в профиле Chrome
- Попробуйте запустить Chrome в видимом режиме (`CHROME_HEADLESS=false`) и войти вручную

### Мало постов найдено
- Instagram может ограничивать количество постов для неавторизованных пользователей
- Авторизуйтесь в Instagram в профиле Chrome
- Реальный парсинг может быть ограничен политиками Instagram

### Бот не отвечает
- Проверьте токен бота в `.env`
- Убедитесь, что бот запущен (`npm run dev`)
- Проверьте логи в консоли

## Безопасность
- Никогда не публикуйте токен бота в открытом доступе
- Не коммитьте файл `.env` в git
- Используйте `.gitignore` для защиты конфиденциальных данных