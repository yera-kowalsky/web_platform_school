# ⌨️ Все команды для Spectrum Document Management

## 🚀 Основные команды

### Установка и запуск
```bash
# Установить все зависимости
npm install

# Запустить проект в режиме разработки
npm run dev

# Сборка для продакшена
npm run build

# Предпросмотр production сборки
npm run preview
```

### Запуск с параметрами
```bash
# Запуск с доступом из сети (для тестирования на телефоне)
npm run dev -- --host

# Запуск на другом порту
npm run dev -- --port 3001

# Запуск с доступом из сети на другом порту
npm run dev -- --host --port 3001
```

## 🧹 Очистка и переустановка

### Полная переустановка зависимостей
```bash
# Windows
rmdir /s node_modules
del package-lock.json
npm install

# Mac/Linux
rm -rf node_modules package-lock.json
npm install
```

### Очистка кеша
```bash
# Очистить кеш Vite
rm -rf .vite

# Очистить все build файлы
rm -rf dist .vite

# Очистить кеш npm
npm cache clean --force
```

## 🔍 Проверка и отладка

### Проверка версий
```bash
# Версия Node.js
node -v

# Версия npm
npm -v

# Список установленных пакетов
npm list

# Проверка на устаревшие пакеты
npm outdated
```

### TypeScript
```bash
# Проверка типов
npx tsc --noEmit

# Очистка TypeScript кеша
npx tsc --build --clean
```

## 🌐 Сетевые команды

### Узнать IP адрес компьютера
```bash
# Windows
ipconfig

# Mac
ifconfig

# Linux
ip addr
# или
hostname -I
```

### Проверка занятости порта
```bash
# Windows
netstat -ano | findstr :3000

# Mac/Linux
lsof -i :3000
```

### Освободить порт
```bash
# Windows (замените PID на номер процесса)
taskkill /PID [номер] /F

# Mac/Linux (замените PID на номер процесса)
kill -9 [номер]
```

## 📦 Управление пакетами

### Установка отдельных пакетов
```bash
# Установить новый пакет
npm install имя-пакета

# Установить пакет для разработки
npm install --save-dev имя-пакета

# Удалить пакет
npm uninstall имя-пакета

# Обновить пакет
npm update имя-пакета
```

### Работа с версиями
```bash
# Обновить все до последних версий
npm update

# Обновить npm до последней версии
npm install -g npm@latest
```

## 🎯 Git команды (если используете)

### Базовые команды
```bash
# Инициализация репозитория
git init

# Добавить все файлы
git add .

# Коммит
git commit -m "Описание изменений"

# Посмотреть статус
git status

# Посмотреть историю
git log
```

### Работа с удаленным репозиторием
```bash
# Добавить удаленный репозиторий
git remote add origin [url]

# Отправить изменения
git push -u origin main

# Получить изменения
git pull

# Клонировать репозиторий
git clone [url]
```

## 🚀 Деплой

### Vercel
```bash
# Установить Vercel CLI
npm install -g vercel

# Войти в аккаунт
vercel login

# Деплой
vercel

# Production деплой
vercel --prod
```

### Netlify CLI
```bash
# Установить Netlify CLI
npm install -g netlify-cli

# Войти в аккаунт
netlify login

# Деплой
netlify deploy

# Production деплой
netlify deploy --prod
```

## 🔧 Утилиты разработки

### Форматирование и линтинг
```bash
# Проверка ESLint (если настроен)
npm run lint

# Автоисправление ESLint
npm run lint -- --fix

# Prettier форматирование (если настроен)
npx prettier --write "**/*.{ts,tsx,js,jsx,json,css,md}"
```

### Анализ размера бандла
```bash
# Сборка с анализом
npm run build -- --mode analyze
```

## 📱 Мобильное тестирование

### Запуск для мобильного тестирования
```bash
# 1. Узнать IP
ipconfig    # Windows
ifconfig    # Mac/Linux

# 2. Запустить с доступом из сети
npm run dev -- --host

# 3. Открыть на телефоне
# http://[ваш-ip]:3000
# Например: http://192.168.1.100:3000
```

## 🐛 Решение проблем

### Ошибка "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Ошибка "Port already in use"
```bash
# Вариант 1: Использовать другой порт
npm run dev -- --port 3001

# Вариант 2: Освободить порт 3000
# Windows
netstat -ano | findstr :3000
taskkill /PID [номер] /F

# Mac/Linux
lsof -i :3000
kill -9 [номер]
```

### TypeScript ошибки
```bash
# Очистить кеш и пересобрать
npx tsc --build --clean
rm -rf node_modules
npm install
```

### Белый экран
```bash
# Очистить все и переустановить
rm -rf node_modules dist .vite package-lock.json
npm install
npm run dev
```

## 📊 Информация о проекте

### Размер проекта
```bash
# Общий размер (Unix)
du -sh .

# Размер node_modules
du -sh node_modules

# Размер без node_modules
du -sh --exclude=node_modules .
```

### Количество файлов
```bash
# Unix
find . -type f | wc -l

# Количество строк кода
find . -name "*.tsx" -o -name "*.ts" | xargs wc -l
```

## 💡 Полезные комбинации

### Полная очистка и перезапуск
```bash
rm -rf node_modules dist .vite package-lock.json
npm install
npm run dev
```

### Быстрая сборка и предпросмотр
```bash
npm run build && npm run preview
```

### Установка и запуск одной командой
```bash
npm install && npm run dev
```

## 🔐 Переменные окружения

### Создание .env файла
```bash
# Копировать пример
cp .env.example .env

# Редактировать (откроется в редакторе)
nano .env    # Linux/Mac
notepad .env # Windows
```

## 📦 Создание архива проекта

### Без node_modules
```bash
# Unix (tar.gz)
tar -czf spectrum-backup.tar.gz --exclude=node_modules --exclude=dist --exclude=.vite .

# Unix (zip)
zip -r spectrum-backup.zip . -x "node_modules/*" "dist/*" ".vite/*"

# Windows PowerShell
Compress-Archive -Path * -DestinationPath spectrum-backup.zip -Exclude node_modules,dist,.vite
```

## 🎓 Обучение

### Просмотр документации
```bash
# Открыть README в браузере (если markdown viewer установлен)
code README.md          # VS Code
open README.md          # Mac
start README.md         # Windows
```

---

## ⚡ Самые частые команды

```bash
npm install              # Установка зависимостей
npm run dev              # Запуск проекта
npm run dev -- --host    # Запуск с доступом из сети
npm run build            # Сборка для продакшена
```

## 🔗 Быстрые ссылки

После запуска `npm run dev`:

- Локально: http://localhost:3000
- В сети: http://[ваш-ip]:3000
- Админка: войти как ceo@spectrum.edu.kz

---

**Копируйте и используйте эти команды по необходимости! 📋**

Версия: 1.0.0
Обновлено: Декабрь 2024
