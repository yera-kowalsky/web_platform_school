# 🚀 Инструкция по установке Spectrum Document Management

## Требования

Перед началом установки убедитесь, что у вас установлено:

- **Node.js** версии 18.0 или выше
- **npm** версии 9.0 или выше (или **yarn**)
- Современный браузер (Chrome, Safari, Firefox, Edge)

## Шаг 1: Скачивание проекта

### Вариант A: Через Git (если проект в репозитории)
```bash
git clone https://github.com/your-org/spectrum-document-management.git
cd spectrum-document-management
```

### Вариант B: Скачать ZIP-архив
1. Скачайте ZIP-архив проекта
2. Распакуйте в нужную папку
3. Откройте терминал в этой папке

## Шаг 2: Установка зависимостей

```bash
npm install
```

Или, если используете yarn:
```bash
yarn install
```

Процесс займет 2-5 минут в зависимости от скорости интернета.

## Шаг 3: Настройка переменных окружения (опционально)

Если нужно настроить переменные окружения:

```bash
cp .env.example .env
```

Затем отредактируйте файл `.env` при необходимости.

## Шаг 4: Запуск проекта

### Режим разработки (Development)

```bash
npm run dev
```

Приложение запустится на `http://localhost:3000`

### Сборка для продакшена (Production)

```bash
npm run build
```

Собранные файлы появятся в папке `dist/`

### Предпросмотр production сборки

```bash
npm run preview
```

## Шаг 5: Открытие в браузере

1. Откройте браузер
2. Перейдите на `http://localhost:3000`
3. Используйте тестовые аккаунты для входа

### Тестовые аккаунты

**CEO (Директор):**
- Email: `ceo@spectrum.edu.kz`
- Пароль: `AAaa1234`

**IT Специалист:**
- Email: `it@spectrum.edu.kz`
- Пароль: `AAaa1234`

## 📱 Тестирование на мобильных устройствах

### На компьютере (Chrome DevTools)

1. Откройте Chrome DevTools (F12)
2. Нажмите на иконку телефона (Toggle Device Toolbar) или Ctrl+Shift+M
3. Выберите iPhone 14 Pro Max
4. Перезагрузите страницу

### На реальном смартфоне

1. Узнайте IP-адрес вашего компьютера:
   - Windows: `ipconfig`
   - Mac/Linux: `ifconfig` или `ip addr`

2. Запустите dev-сервер с доступом из сети:
   ```bash
   npm run dev -- --host
   ```

3. На смартфоне откройте браузер и перейдите на:
   ```
   http://[IP-адрес-компьютера]:3000
   ```
   Например: `http://192.168.1.100:3000`

4. Для iOS: Добавьте сайт на домашний экран для эффекта нативного приложения

## ⚠️ Возможные проблемы и решения

### Ошибка "Cannot find module"

```bash
# Удалите node_modules и package-lock.json
rm -rf node_modules package-lock.json

# Переустановите зависимости
npm install
```

### Ошибка "Port 3000 is already in use"

```bash
# Измените порт в команде запуска
npm run dev -- --port 3001
```

Или завершите процесс, использующий порт 3000:
- Windows: `netstat -ano | findstr :3000` затем `taskkill /PID [PID] /F`
- Mac/Linux: `lsof -i :3000` затем `kill -9 [PID]`

### Проблемы с TypeScript

```bash
# Очистите кеш TypeScript
npx tsc --build --clean

# Перезапустите dev-сервер
npm run dev
```

### Белый экран после сборки

Проверьте консоль браузера (F12) на наличие ошибок. Обычно помогает:

```bash
# Очистите кеш сборки
rm -rf dist .vite

# Пересоберите проект
npm run build
```

## 🔧 Расширенные настройки

### Изменение порта

Отредактируйте `vite.config.ts`:

```typescript
export default defineConfig({
  server: {
    port: 3001, // Ваш порт
    host: true
  }
})
```

### Настройка базового пути (для размещения в подпапке)

В `vite.config.ts`:

```typescript
export default defineConfig({
  base: '/spectrum/', // Базовый путь
  // ... остальная конфигурация
})
```

## 🚀 Деплой на хостинг

### Vercel (рекомендуется)

1. Установите Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Войдите в аккаунт:
   ```bash
   vercel login
   ```

3. Деплой:
   ```bash
   vercel
   ```

### Netlify

1. Соберите проект:
   ```bash
   npm run build
   ```

2. Загрузите содержимое папки `dist/` на Netlify через веб-интерфейс

### Другие хостинги

Для большинства хостингов достаточно:

1. Собрать проект: `npm run build`
2. Загрузить содержимое папки `dist/` на хостинг
3. Настроить редирект всех запросов на `index.html` (для SPA)

## 📚 Дополнительные ресурсы

- [Документация Vite](https://vitejs.dev/)
- [Документация React](https://react.dev/)
- [Документация Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)

## 💬 Поддержка

При возникновении проблем:
1. Проверьте версии Node.js и npm: `node -v` и `npm -v`
2. Проверьте консоль браузера на ошибки (F12)
3. Попробуйте удалить `node_modules` и переустановить зависимости
4. Свяжитесь с IT-специалистом: it@spectrum.edu.kz

---

**Успешной установки! 🎉**
