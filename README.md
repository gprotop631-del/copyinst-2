# Instagram Copy Bot

Telegram бот для копирования ссылок на видео из Instagram аккаунтов.

## Возможности

- Получение ссылок на последние видео из Instagram аккаунта
- Фильтрация по количеству видео (например, последние 30 роликов)
- Фильтрация по датам (например, видео с 12.04.2026 по 12.05.2026)
- Использование реального браузера Chrome для парсинга (обход капчи)
- Поддержка публичных и приватных аккаунтов (при авторизации в Chrome)

## Установка

1. Клонируйте репозиторий:
```bash
git clone <repository-url>
cd instacopy2
```

2. Установите зависимости:
```bash
npm install
```

3. Настройте переменные окружения:
```bash
cp .env.example .env
```

4. Получите токен Telegram бота:
   - Откройте Telegram и найдите @BotFather
   - Создайте нового бота с помощью команды `/newbot`
   - Скопируйте полученный токен
   - Вставьте токен в файл `.env`:
```
TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here
```

## Настройка Chrome для парсинга

### Вариант 1: Использование мок-данных (рекомендуется для тестирования)
- Установите `USE_MOCK=true` в `.env`
- Бот будет использовать тестовые данные без реального парсинга

### Вариант 2: Запуск Chrome в фоновом режиме
1. Установите в `.env`:
```
CHROME_HEADLESS=true
USE_MOCK=false
```
2. Бот автоматически запустит Chrome в фоновом режиме

### Вариант 3: Подключение к уже запущенному Chrome
1. Запустите Chrome с remote debugging:
```
chrome.exe --remote-debugging-port=9222 --user-data-dir="C:\Users\gprot\AppData\Local\Google\Chrome\User Data"
```
2. Получите WebSocket endpoint:
   - Откройте `http://localhost:9222/json/version`
   - Скопируйте значение `webSocketDebuggerUrl`
   - Вставьте в `.env`:
```
CHROME_WS_ENDPOINT=ws://127.0.0.1:9222/devtools/browser/...
CHROME_HEADLESS=false
USE_MOCK=false
```

**Важно:** Убедитесь, что вы авторизованы в Instagram в этом профиле Chrome!

## Запуск

### Разработка (с hot reload):
```bash
npm run dev
```

### Продакшен:
```bash
npm start
```

## Использование

1. Найдите своего бота в Telegram и начните диалог
2. Отправьте команду `/start` для начала работы
3. Отправьте ссылку на Instagram аккаунт в одном из форматов:

### Примеры:

**Простая ссылка (последние 30 видео):**
```
https://www.instagram.com/username/
```

**С указанием количества видео:**
```
https://www.instagram.com/username/ + 50
```

**С фильтром по датам:**
```
https://www.instagram.com/username/ + 12.04.2026-12.05.2026
```

## Структура проекта

```
src/
├── bot/           # Логика Telegram бота
├── instagram/     # Парсинг Instagram через Puppeteer
├── utils/         # Вспомогательные утилиты
├── config/        # Конфигурация
└── index.js       # Точка входа
```

## Режимы работы

1. **Мок-режим** (`USE_MOCK=true`) - тестовые данные, быстрая работа
2. **Реальный парсинг** (`USE_MOCK=false`) - реальный парсинг через Chrome
   - `CHROME_HEADLESS=true` - Chrome в фоновом режиме
   - `CHROME_HEADLESS=false` - видимый Chrome (для отладки)

## Важные заметки

- Для реального парсинга убедитесь, что авторизованы в Instagram в профиле Chrome
- Instagram может блокировать частые запросы - делайте паузы между запросами
- Рекомендуется начать с мок-данных для тестирования бота
- Chrome должен быть установлен по пути: `C:\Program Files\Google\Chrome\Application\chrome.exe`

## Лицензия

MIT