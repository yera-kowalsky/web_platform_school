# 📂 Структура проекта Spectrum Document Management

## Полный список файлов

```
spectrum-document-management/
│
├── 📄 Configuration Files (Конфигурация)
│   ├── package.json              # Зависимости и скрипты
│   ├── tsconfig.json             # Конфигурация TypeScript
│   ├── vite.config.ts            # Конфигурация Vite
│   ├── .gitignore                # Игнорируемые файлы для Git
│   └── .env.example              # Пример переменных окружения
│
├── 🌐 Entry Points (Точки входа)
│   ├── index.html                # HTML шаблон
│   ├── index.tsx                 # Точка входа React
│   └── App.tsx                   # Главный компонент приложения
│
├── 📚 Documentation (Документация)
│   ├── README.md                 # Главная документация
│   ├── INSTALLATION.md           # Инструкция по установке
│   ├── QUICK_GUIDE.md           # Быстрая шпаргалка
│   ├── PROJECT_STRUCTURE.md      # Этот файл
│   ├── QUICK_START_GUIDE.md      # Быстрый старт (оригинальный)
│   ├── PLATFORM_READY_GUIDE.md   # Руководство по платформе
│   ├── APPROVAL_ROUTE_EDITOR_README.md  # Редактор маршрутов
│   └── VISUAL_PREVIEW.md         # Визуальный превью
│
├── 🎨 Styles (Стили)
│   └── styles/
│       └── globals.css           # Глобальные стили (Tailwind + Custom)
│
├── 🧩 Components (Компоненты)
│   ├── components/
│   │   │
│   │   ├── 📱 Main Pages (Основные страницы)
│   │   │   ├── HomePage.tsx              # Главная страница
│   │   │   ├── NewRequestPage.tsx        # Создание новой заявки
│   │   │   ├── MyRequestsPage.tsx        # Мои заявки
│   │   │   ├── RequestDetailPage.tsx     # Детали заявки
│   │   │   ├── ProfilePage.tsx           # Профиль пользователя
│   │   │   ├── LoginPage.tsx             # Страница входа
│   │   │   ├── RegistrationPage.tsx      # Регистрация
│   │   │   └── ForgotPasswordPage.tsx    # Восстановление пароля
│   │   │
│   │   ├── 👑 Admin Pages (Админ-страницы)
│   │   │   ├── SuperAdminPage.tsx        # Страница суперадмина
│   │   │   ├── CEODashboard.tsx          # Dashboard CEO
│   │   │   ├── AnalyticsPage.tsx         # Аналитика
│   │   │   └── AdminPanel.tsx            # Административная панель
│   │   │
│   │   ├── 🧭 Navigation (Навигация)
│   │   │   ├── Header.tsx                # Верхний хедер
│   │   │   ├── Navigation.tsx            # Боковая навигация
│   │   │   ├── MobileTabBar.tsx          # Мобильная нижняя навигация ⭐
│   │   │   ├── UserMenu.tsx              # Меню пользователя
│   │   │   └── LanguageSwitcher.tsx      # Переключатель языка
│   │   │
│   │   ├── 🎯 Request Components (Компоненты заявок)
│   │   │   ├── RequestActionsPanel.tsx   # Панель действий с заявкой
│   │   │   └── RequestRouteMap.tsx       # Карта маршрута заявки
│   │   │
│   │   ├── 📝 Forms (Формы заявок - 12 типов)
│   │   │   └── forms/
│   │   │       ├── InviteGuestForm.tsx           # Пригласить гостя
│   │   │       ├── RoomRequestForm.tsx           # Запрос кабинета
│   │   │       ├── MaintenanceForm.tsx           # АХО
│   │   │       ├── ITSupportForm.tsx             # IT-поддержка ⭐
│   │   │       ├── HRLeaveForm.tsx               # Отпуск
│   │   │       ├── SalaryReferenceForm.tsx       # Справка о зарплате
│   │   │       ├── AdvanceForm.tsx               # Аванс
│   │   │       ├── PurchaseForm.tsx              # Оплата товаров
│   │   │       ├── ServiceForm.tsx               # Оказание услуг
│   │   │       ├── ContractForm.tsx              # Договор ГПХ
│   │   │       ├── TimeOffForm.tsx               # Отгул
│   │   │       └── SuppliesForm.tsx              # Канцтовары
│   │   │
│   │   ├── ⚙️ Admin Components (Админ-компоненты)
│   │   │   └── admin/
│   │   │       ├── ApprovalRouteEditor.tsx       # Редактор маршрутов согласования
│   │   │       ├── RequestTypeManagement.tsx     # Управление типами заявок
│   │   │       └── UserManagement.tsx            # Управление пользователями
│   │   │
│   │   ├── 🖼️ Figma Components (Компоненты Figma)
│   │   │   └── figma/
│   │   │       └── ImageWithFallback.tsx         # Компонент изображения с фолбэком
│   │   │
│   │   └── 🎨 UI Components (UI компоненты)
│   │       └── ui/
│   │           ├── accordion.tsx         # Аккордеон
│   │           ├── alert-dialog.tsx      # Диалог уведомления
│   │           ├── alert.tsx             # Уведомление
│   │           ├── avatar.tsx            # Аватар
│   │           ├── badge.tsx             # Бейдж
│   │           ├── button.tsx            # Кнопка
│   │           ├── calendar.tsx          # Календарь
│   │           ├── card.tsx              # Карточка
│   │           ├── chart.tsx             # График
│   │           ├── checkbox.tsx          # Чекбокс
│   │           ├── dialog.tsx            # Диалог
│   │           ├── dropdown-menu.tsx     # Выпадающее меню
│   │           ├── input.tsx             # Поле ввода
│   │           ├── label.tsx             # Метка
│   │           ├── select.tsx            # Выбор
│   │           ├── separator.tsx         # Разделитель
│   │           ├── sheet.tsx             # Боковая панель
│   │           ├── table.tsx             # Таблица
│   │           ├── tabs.tsx              # Вкладки
│   │           ├── textarea.tsx          # Текстовое поле
│   │           ├── tooltip.tsx           # Подсказка
│   │           └── ... (и другие UI компоненты)
│
├── 🔄 Contexts (Контексты)
│   └── contexts/
│       └── LanguageContext.tsx           # Контекст многоязычности (RU/KZ/EN)
│
├── 🛠️ Utils (Утилиты)
│   └── utils/
│       ├── adminSettings.ts              # Настройки прав доступа
│       ├── mockData.ts                   # Тестовые данные
│       └── requestVisibility.ts          # Видимость заявок
│
├── 📦 Types (Типы TypeScript)
│   └── types/
│       └── routes.ts                     # Типы маршрутов
│
└── 📋 Archive (Архивные документы)
    ├── PLATFORM_CODE_V24.md              # Код версии 24
    ├── PLATFORM_CODE_V25_COMPLETE.md     # Полный код версии 25
    ├── PLATFORM_CODES_CEO_DASHBOARD_IT_SUPPORT.md
    ├── CHANGELOG_V25.md                  # Изменения версии 25
    ├── FIGMA_MAKE_PROMPTS_SPECTRUM.md    # Промпты для Figma
    ├── ARCHITECTURE.md                   # Архитектура
    ├── INDEX.md                          # Индекс
    ├── README_FINAL.md                   # Финальный README
    └── Attributions.md                   # Атрибуции
```

## 📊 Статистика проекта

### Компоненты
- **Основных страниц:** 8
- **Админ-страниц:** 4
- **Форм заявок:** 12
- **UI компонентов:** 40+
- **Всего компонентов:** 65+

### Код
- **TypeScript файлов:** ~75
- **Строк кода:** ~15,000+
- **Языков интерфейса:** 3 (RU, KZ, EN)
- **Типов заявок:** 13

### Функциональность
- ✅ Полная мобильная адаптация
- ✅ Многоязычность (3 языка)
- ✅ 13 типов заявок с маршрутами
- ✅ Система согласования
- ✅ Админ-панель для суперадминов
- ✅ Статистика и аналитика
- ✅ Уведомления
- ✅ История согласований

## 🎯 Ключевые файлы (самые важные)

### Обязательные для запуска
1. `package.json` - Зависимости
2. `vite.config.ts` - Конфигурация сборки
3. `tsconfig.json` - TypeScript
4. `index.html` - HTML шаблон
5. `index.tsx` - Точка входа
6. `App.tsx` - Главный компонент

### Стили
7. `styles/globals.css` - Все стили

### Логика
8. `contexts/LanguageContext.tsx` - Языки
9. `utils/adminSettings.ts` - Права доступа
10. `utils/requestVisibility.ts` - Видимость заявок

### Ключевые компоненты
11. `components/Header.tsx` - Хедер
12. `components/MobileTabBar.tsx` - Мобильная навигация ⭐
13. `components/HomePage.tsx` - Главная
14. `components/AdminPanel.tsx` - Админка

## 📱 Мобильная адаптация

### Новые файлы (добавлены в v1.0)
- `components/MobileTabBar.tsx` - Нижняя навигация
- Обновлены все формы для мобильных
- Добавлены mobile-first CSS в `globals.css`

### Адаптированные компоненты
- ✅ Header - компактный на мобильных
- ✅ HomePage - оптимизированная версия
- ✅ All Forms - одноколоночный layout
- ✅ MyRequestsPage - touch-friendly
- ✅ Navigation - скрыта на мобильных

## 🔄 Зависимости (package.json)

### Production
- `react` - UI фреймворк
- `react-dom` - React DOM
- `lucide-react` - Иконки
- `recharts` - Графики
- `motion` - Анимации
- `sonner` - Toast уведомления

### Development
- `vite` - Сборщик
- `typescript` - Типизация
- `tailwindcss` - CSS фреймворк
- `@vitejs/plugin-react` - React плагин

## 🎨 Стили

### globals.css содержит:
- Tailwind CSS base
- Custom CSS variables
- Mobile-first медиазапросы
- iOS-стиль анимации
- Safe Area для iPhone
- Typography система

## 🌐 Многоязычность

`LanguageContext.tsx` включает переводы:
- 🇷🇺 Русский (по умолчанию)
- 🇰🇿 Казахский  
- 🇬🇧 Английский

Переводы для:
- Интерфейса (кнопки, меню)
- Типов заявок
- Статусов
- Уведомлений
- Форм

## 🔐 Безопасность

⚠️ **Текущая версия** использует localStorage (mock данные)

Для production потребуется:
- Backend (Supabase рекомендуется)
- Настоящая БД
- Аутентификация
- Шифрование
- HTTPS

## 📦 Размер проекта

Примерные размеры:
- `node_modules/` - ~300 MB (после установки)
- `dist/` - ~500 KB (после сборки)
- Исходный код - ~5 MB
- Документация - ~500 KB

## 🚀 Команды npm

```bash
npm install          # Установка зависимостей
npm run dev          # Запуск dev-сервера
npm run build        # Сборка для продакшена
npm run preview      # Предпросмотр сборки
```

## 📝 Лицензия

© 2024 Spectrum International School

---

**Версия:** 1.0.0 (Mobile-Ready)
**Последнее обновление:** Декабрь 2024
**Всего файлов:** 80+
