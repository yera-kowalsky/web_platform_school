# Spectrum International School - ЭДО Платформа v25
## Полный листинг кода платформы электронного документооборота

**Версия**: 25 (с визуальным редактором маршрутов)  
**Дата**: 13 декабря 2025  
**Обновление**: Добавлен визуальный редактор маршрута согласования

---

## СОДЕРЖАНИЕ

1. [Визуальный редактор маршрута](#визуальный-редактор-маршрута-v25) - **НОВОЕ в v25**
2. [Панель суперадмина](#панель-суперадмина)
3. [Утилиты администрирования](#утилиты-администрирования)
4. [Основное приложение](#основное-приложение)

---

## ВИЗУАЛЬНЫЙ РЕДАКТОР МАРШРУТА (v25)

### /components/admin/ApprovalRouteEditor.tsx

**НОВЫЙ КОМПОНЕНТ** - Визуальный редактор для управления маршрутами согласования

```typescript
// components/admin/ApprovalRouteEditor.tsx
import React from 'react';
import { ApprovalRouteStep } from '../../utils/adminSettings';

interface ApprovalRouteEditorProps {
  route: ApprovalRouteStep[];
  onChange: (updatedRoute: ApprovalRouteStep[]) => void;
}

const positions = [
  'Директор',
  'Зам. по учебной части',
  'HR Менеджер',
  'Бухгалтер',
  'Юрист',
  'Завхоз',
  'Офис-менеджер',
  'Снабженец',
  'Руководитель отдела',
  'Охрана',
  'IT Специалист'
];

export default function ApprovalRouteEditor({ route, onChange }: ApprovalRouteEditorProps) {
  const handleAddStep = () => {
    const newStep: ApprovalRouteStep = {
      position: 'Директор',
      order: route.length + 1,
      required: true
    };
    onChange([...route, newStep]);
  };

  const handleRemove = (index: number) => {
    const newRoute = [...route];
    newRoute.splice(index, 1);
    onChange(
      newRoute.map((step, i) => ({ ...step, order: i + 1 })) // update order
    );
  };

  const handlePositionChange = (index: number, newPos: string) => {
    const newRoute = [...route];
    newRoute[index].position = newPos;
    onChange(newRoute);
  };

  const handleToggleRequired = (index: number) => {
    const newRoute = [...route];
    newRoute[index].required = !newRoute[index].required;
    onChange(newRoute);
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const newRoute = [...route];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newRoute.length) return;
    [newRoute[index], newRoute[targetIndex]] = [newRoute[targetIndex], newRoute[index]];
    onChange(
      newRoute.map((step, i) => ({ ...step, order: i + 1 }))
    );
  };

  return (
    <div className="space-y-4">
      {route.map((step, index) => (
        <div
          key={index}
          className="flex items-center gap-2 bg-gray-50 p-3 rounded border border-gray-200"
        >
          <span className="text-sm font-medium">Этап {index + 1}:</span>
          <select
            value={step.position}
            onChange={(e) => handlePositionChange(index, e.target.value)}
            className="border px-2 py-1 rounded"
          >
            {positions.map((pos) => (
              <option key={pos} value={pos}>{pos}</option>
            ))}
          </select>
          <label className="text-sm flex items-center gap-1">
            <input
              type="checkbox"
              checked={step.required}
              onChange={() => handleToggleRequired(index)}
            /> Обязательный
          </label>
          <button
            onClick={() => handleMove(index, 'up')}
            className="text-xs text-blue-600 hover:underline"
          >⬆️</button>
          <button
            onClick={() => handleMove(index, 'down')}
            className="text-xs text-blue-600 hover:underline"
          >⬇️</button>
          <button
            onClick={() => handleRemove(index)}
            className="text-xs text-red-600 hover:underline"
          >Удалить</button>
        </div>
      ))}
      <button
        onClick={handleAddStep}
        className="px-4 py-2 bg-purple-600 text-white text-sm rounded hover:bg-purple-700"
      >Добавить этап</button>
    </div>
  );
}
```

---

## ПАНЕЛЬ СУПЕРАДМИНА

### /components/SuperAdminPage.tsx

```typescript
import React, { useState } from 'react';
import { Settings, Users, FileText } from 'lucide-react';
import UserManagement from './admin/UserManagement';
import RequestTypeManagement from './admin/RequestTypeManagement';
import { useLanguage } from '../contexts/LanguageContext';

interface UserData {
  fullName: string;
  position: string;
  department: string;
  phone: string;
  office: string;
  email: string;
  password: string;
}

interface SuperAdminPageProps {
  users: UserData[];
  onUpdateUsers: (users: UserData[]) => void;
}

export default function SuperAdminPage({ users, onUpdateUsers }: SuperAdminPageProps) {
  const [activeTab, setActiveTab] = useState<'users' | 'requests'>('users');
  const { t } = useLanguage();

  const tabs = [
    {
      id: 'users' as const,
      label: 'Управление пользователями',
      icon: Users,
      labelEn: 'User Management',
      labelKk: 'Пайдаланушыларды басқару'
    },
    {
      id: 'requests' as const,
      label: 'Настройка типов заявок',
      icon: FileText,
      labelEn: 'Request Type Settings',
      labelKk: 'Өтінім түрлерін баптау'
    }
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-purple-400 rounded-xl md:rounded-2xl p-4 md:p-6 text-white shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <Settings className="w-6 h-6 md:w-8 md:h-8" />
          <h2 className="text-xl md:text-2xl">Панель суперадмина</h2>
        </div>
        <p className="text-sm md:text-base text-purple-50">
          Управление пользователями и настройка системы
        </p>
      </div>

      <div className="bg-white rounded-xl md:rounded-2xl shadow-md overflow-hidden">
        <div className="flex border-b border-gray-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 md:py-4 transition-colors ${
                  isActive
                    ? 'bg-purple-50 text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4 md:w-5 md:h-5" />
                <span className="text-xs md:text-sm hidden sm:inline">{tab.label}</span>
                <span className="text-xs md:text-sm sm:hidden">
                  {tab.id === 'users' ? 'Пользователи' : 'Заявки'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="p-4 md:p-6">
          {activeTab === 'users' && (
            <UserManagement users={users} onUpdateUsers={onUpdateUsers} />
          )}
          {activeTab === 'requests' && (
            <RequestTypeManagement users={users} />
          )}
        </div>
      </div>
    </div>
  );
}
```

---

## УТИЛИТЫ АДМИНИСТРИРОВАНИЯ

### /utils/adminSettings.ts

```typescript
// Types for Admin Settings
export interface AccessRule {
  type: 'user' | 'position';
  value: string; // email for user, position name for position
}

export interface RequestTypeSettings {
  id: string;
  name: string;
  visibleTo: AccessRule[];
  initiators: AccessRule[];
  approvalRoute: ApprovalRouteStep[];
}

export interface ApprovalRouteStep {
  position: string;
  order: number;
  required: boolean;
}

export interface AdminSettings {
  requestTypes: RequestTypeSettings[];
}

const defaultRequestTypes: RequestTypeSettings[] = [
  {
    id: 'guest',
    name: 'Пригласить гостя',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Охрана', order: 1, required: true },
      { position: 'Директор', order: 2, required: true }
    ]
  },
  {
    id: 'room',
    name: 'Запросить кабинет',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Зам. по учебной части', order: 1, required: true },
      { position: 'Директор', order: 2, required: true }
    ]
  },
  {
    id: 'maintenance',
    name: 'АХО',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Завхоз', order: 1, required: true },
      { position: 'Директор', order: 2, required: true }
    ]
  },
  {
    id: 'leave',
    name: 'Отпуск',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Руководитель отдела', order: 1, required: true },
      { position: 'Директор', order: 2, required: true },
      { position: 'HR Менеджер', order: 3, required: true },
      { position: 'Бухгалтер', order: 4, required: true }
    ]
  },
  {
    id: 'salary-reference',
    name: 'Справка о зарплате',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Бухгалтер', order: 1, required: true }
    ]
  },
  {
    id: 'advance',
    name: 'Аванс',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Директор', order: 1, required: true },
      { position: 'Бухгалтер', order: 2, required: true }
    ]
  },
  {
    id: 'purchase',
    name: 'Оплата за товар',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Завхоз', order: 1, required: true },
      { position: 'Директор', order: 2, required: true },
      { position: 'Бухгалтер', order: 3, required: true }
    ]
  },
  {
    id: 'service',
    name: 'Оказание услуг',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Офис-менеджер', order: 1, required: true },
      { position: 'Директор', order: 2, required: true },
      { position: 'Бухгалтер', order: 3, required: true }
    ]
  },
  {
    id: 'contract',
    name: 'Договор ГПХ',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'HR Менеджер', order: 1, required: true },
      { position: 'Директор', order: 2, required: true },
      { position: 'Юрист', order: 3, required: false }
    ]
  },
  {
    id: 'timeoff',
    name: 'Отгул',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Руководитель отдела', order: 1, required: true },
      { position: 'Директор', order: 2, required: true }
    ]
  },
  {
    id: 'supplies',
    name: 'Канцтовары',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Завхоз', order: 1, required: true }
    ]
  }
];

const SETTINGS_KEY = 'admin_settings';

export const getAdminSettings = (): AdminSettings => {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading admin settings:', error);
  }
  
  return {
    requestTypes: defaultRequestTypes
  };
};

export const saveAdminSettings = (settings: AdminSettings): void => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving admin settings:', error);
  }
};

export const getRequestTypeSettings = (requestTypeId: string): RequestTypeSettings | undefined => {
  const settings = getAdminSettings();
  return settings.requestTypes.find(rt => rt.id === requestTypeId);
};

export const updateRequestTypeSettings = (requestTypeId: string, updates: Partial<RequestTypeSettings>): void => {
  const settings = getAdminSettings();
  const index = settings.requestTypes.findIndex(rt => rt.id === requestTypeId);
  
  if (index !== -1) {
    settings.requestTypes[index] = {
      ...settings.requestTypes[index],
      ...updates
    };
    saveAdminSettings(settings);
  }
};

export const canUserSeeRequestType = (requestTypeId: string, userEmail: string, userPosition: string): boolean => {
  const settings = getRequestTypeSettings(requestTypeId);
  if (!settings) return true;
  
  if (settings.visibleTo.some(rule => rule.type === 'position' && rule.value === 'all')) {
    return true;
  }
  
  if (settings.visibleTo.some(rule => rule.type === 'user' && rule.value === userEmail)) {
    return true;
  }
  
  if (settings.visibleTo.some(rule => rule.type === 'position' && rule.value === userPosition)) {
    return true;
  }
  
  return false;
};

export const canUserInitiateRequest = (requestTypeId: string, userEmail: string, userPosition: string): boolean => {
  const settings = getRequestTypeSettings(requestTypeId);
  if (!settings) return true;
  
  if (settings.initiators.some(rule => rule.type === 'position' && rule.value === 'all')) {
    return true;
  }
  
  if (settings.initiators.some(rule => rule.type === 'user' && rule.value === userEmail)) {
    return true;
  }
  
  if (settings.initiators.some(rule => rule.type === 'position' && rule.value === userPosition)) {
    return true;
  }
  
  return false;
};

export const getApprovalRoute = (requestTypeId: string): ApprovalRouteStep[] => {
  const settings = getRequestTypeSettings(requestTypeId);
  if (!settings) return [];
  
  return settings.approvalRoute.sort((a, b) => a.order - b.order);
};

export const resetAdminSettings = (): void => {
  saveAdminSettings({
    requestTypes: defaultRequestTypes
  });
};
```

---

## ОСНОВНОЕ ПРИЛОЖЕНИЕ

### /App.tsx (фрагмент)

```typescript
// Фрагмент интеграции панели суперадмина в основное приложение

export default function App() {
  // ... остальной код ...
  
  const testAccounts = [
    {
      fullName: 'Абдулдаев Ерхан',
      position: 'Директор',
      department: 'Директор',
      phone: '8 707 953 57 09',
      office: '218',
      email: 'ceo@spectrum.edu.kz',
      password: 'AAaa1234'
    },
    // ... другие аккаунты ...
  ];

  // ... остальной код ...

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#F0F2F5]">
        <Header 
          notifications={userData ? getVisibleNotifications(allNotifications, userData, requests) : allNotifications} 
          onNotificationClick={handleNotificationClick}
          onLogoClick={handleLogoClick}
          onMarkAsRead={handleMarkAsRead}
          onLogout={handleLogout}
        />

        <main className="max-w-7xl mx-auto px-3 md:px-4 py-4 md:py-6 pb-20 md:pb-24">
          {/* ... другие страницы ... */}
          
          {currentPage === 'admin' && userData?.email === 'ceo@spectrum.edu.kz' && (
            <SuperAdminPage 
              users={testAccounts} 
              onUpdateUsers={(users) => {
                console.log('Updated users:', users);
              }} 
            />
          )}
        </main>

        {!selectedForm && !selectedRequest && (
          <Navigation 
            currentPage={currentPage} 
            onNavigate={setCurrentPage} 
            notifications={allNotifications.filter(n => !n.read).length} 
            userEmail={userData?.email} 
          />
        )}
      </div>
    </LanguageProvider>
  );
}
```

---

## ИНФОРМАЦИЯ О ПРОЕКТЕ

**Название:** Spectrum International School - Платформа ЭДО (Электронный документооборот)  
**Версия:** v25 (с визуальным редактором маршрутов)  
**Предыдущая версия:** v24 (панель суперадмина)  
**Дата:** 13 декабря 2025  
**Технологии:** React, TypeScript, Tailwind CSS  
**Хранилище данных:** localStorage (mock данные)

---

## НОВЫЕ ВОЗМОЖНОСТИ В v25

### ✨ Визуальный редактор маршрута согласования

#### Основные функции:
- ✅ **Dropdown выбора должности**: выбор согласующего из предустановленного списка
- ✅ **Checkbox "Обязательный"**: отметка обязательности этапа
- ✅ **Кнопки ⬆️⬇️**: перемещение этапов вверх/вниз
- ✅ **Кнопка "Удалить"**: удаление этапа из маршрута
- ✅ **Кнопка "Добавить этап"**: добавление нового этапа (фиолетовая, выделенная)
- ✅ **Автоматическая нумерация**: порядок обновляется автоматически при любых изменениях

#### Доступные должности:
1. Директор
2. Зам. по учебной части
3. HR Менеджер
4. Бухгалтер
5. Юрист
6. Завхоз
7. Офис-менеджер
8. Снабженец
9. Руководитель отдела
10. Охрана
11. IT Специалист

#### Технические детали:
```typescript
interface ApprovalRouteStep {
  position: string;    // Должность согласующего
  order: number;       // Порядковый номер (автоматически обновляется)
  required: boolean;   // Обязательный этап или нет
}

interface ApprovalRouteEditorProps {
  route: ApprovalRouteStep[];
  onChange: (updatedRoute: ApprovalRouteStep[]) => void;
}
```

---

## РАСПОЛОЖЕНИЕ РЕДАКТОРА

**Путь навигации:**
1. Войти как CEO (`ceo@spectrum.edu.kz`)
2. Перейти в "Панель суперадмина"
3. Выбрать вкладку "Настройка типов заявок"
4. Раскрыть любой тип заявки
5. Прокрутить до секции "Маршрут согласования"

---

## ПРИМЕРЫ МАРШРУТОВ

### Простой маршрут (2 этапа)
**Пригласить гостя:**
```
Этап 1: Охрана           ☑ Обязательный
Этап 2: Директор         ☑ Обязательный
```

### Сложный маршрут (4 этапа)
**Отпуск:**
```
Этап 1: Руководитель отдела  ☑ Обязательный
Этап 2: Директор             ☑ Обязательный
Этап 3: HR Менеджер          ☑ Обязательный
Этап 4: Бухгалтер            ☑ Обязательный
```

### С необязательным этапом
**Договор ГПХ:**
```
Этап 1: HR Менеджер      ☑ Обязательный
Этап 2: Директор         ☑ Обязательный
Этап 3: Юрист            ☐ Можно пропустить
```

---

## ФАЙЛОВАЯ СТРУКТУРА

```
/components/
  /admin/
    ApprovalRouteEditor.tsx       ← НОВЫЙ файл (v25)
    RequestTypeManagement.tsx     ← Обновлён (интеграция редактора)
    UserManagement.tsx
  SuperAdminPage.tsx
  
/utils/
  adminSettings.ts                ← Расширен (типы для маршрутов)

/App.tsx                          ← Основное приложение
```

---

## ДОСТУП

**Только для суперадмина:**
- Email: `ceo@spectrum.edu.kz`
- Password: `AAaa1234`

---

## СОХРАНЕНИЕ ИЗМЕНЕНИЙ

Все изменения в маршрутах сохраняются:
1. Автоматически при каждом изменении (в state)
2. Постоянно при нажатии кнопки **"Сохранить все"** в верхней части страницы настроек

Данные хранятся в `localStorage` под ключом `admin_settings`

---

**© 2025 Spectrum International School**
