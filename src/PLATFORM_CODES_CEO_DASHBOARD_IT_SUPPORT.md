# Платформа ЭДО Spectrum International School - CEO Dashboard & IT Support
## Полный код всех компонентов

---

## 📋 Содержание

1. [CEODashboard.tsx](#ceodashboard) - Панель статистики для CEO
2. [ITSupportForm.tsx](#itsupportform) - Форма заявки на IT-поддержку
3. [HomePage.tsx](#homepage) - Главная страница (обновлена)
4. [NewRequestPage.tsx](#newrequestpage) - Страница выбора типа заявки (обновлена)
5. [adminSettings.ts](#adminsettings) - Настройки маршрутов (обновлены)
6. [mockData.ts](#mockdata) - Mock данные для статистики
7. [App.tsx](#app) - Главный компонент приложения (обновлен)

---

## <a id="ceodashboard"></a>1. CEODashboard.tsx

**Путь:** `/components/CEODashboard.tsx`

```tsx
import React, { useState, useMemo } from 'react';
import { BarChart3, TrendingUp, Clock, CheckCircle, PieChart, Calendar } from 'lucide-react';
import { PieChart as RechartsPie, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Request } from '../App';

interface CEODashboardProps {
  requests: Request[];
}

type Period = 'day' | 'week' | 'month' | 'year';

interface DepartmentStats {
  department: string;
  total: number;
  inProgress: number;
  completed: number;
  color: string;
}

export default function CEODashboard({ requests }: CEODashboardProps) {
  const [period, setPeriod] = useState<Period>('month');

  // Фильтрация заявок по периоду
  const filteredRequests = useMemo(() => {
    const now = new Date();
    const filterDate = new Date();

    switch (period) {
      case 'day':
        filterDate.setDate(now.getDate() - 1);
        break;
      case 'week':
        filterDate.setDate(now.getDate() - 7);
        break;
      case 'month':
        filterDate.setMonth(now.getMonth() - 1);
        break;
      case 'year':
        filterDate.setFullYear(now.getFullYear() - 1);
        break;
    }

    return requests.filter(req => new Date(req.date) >= filterDate);
  }, [requests, period]);

  // Статистика по отделам
  const departmentStats: DepartmentStats[] = useMemo(() => {
    const departments = [
      { name: 'АХО', types: ['АХО', 'Запросить кабинет', 'Канцтовары'], color: '#3B82F6' },
      { name: 'Бухгалтерия', types: ['Аванс', 'Справка о зарплате', 'Оплата за товар'], color: '#10B981' },
      { name: 'HR', types: ['Отпуск', 'Договор ГПХ', 'Отгул'], color: '#F59E0B' },
      { name: 'IT', types: ['IT-поддержка'], color: '#8B5CF6' }
    ];

    return departments.map(dept => {
      const deptRequests = filteredRequests.filter(req => dept.types.includes(req.type));
      const total = deptRequests.length;
      const completed = deptRequests.filter(req => req.status === 'completed').length;
      const inProgress = deptRequests.filter(req => req.status === 'pending' || req.status === 'approved').length;

      return {
        department: dept.name,
        total,
        inProgress,
        completed,
        color: dept.color
      };
    });
  }, [filteredRequests]);

  // Общая статистика для круговой диаграммы
  const overallStats = useMemo(() => {
    const total = filteredRequests.length;
    const completed = filteredRequests.filter(req => req.status === 'completed').length;
    const rejected = filteredRequests.filter(req => req.status === 'rejected').length;
    const inProgress = filteredRequests.filter(req => req.status === 'pending' || req.status === 'approved').length;

    return [
      { name: 'Завершено', value: completed, color: '#10B981' },
      { name: 'В работе', value: inProgress, color: '#F59E0B' },
      { name: 'Отклонено', value: rejected, color: '#EF4444' }
    ];
  }, [filteredRequests]);

  const periodLabels = {
    day: 'День',
    week: 'Неделя',
    month: 'Месяц',
    year: 'Год'
  };

  const totalRequests = filteredRequests.length;
  const completedRequests = filteredRequests.filter(req => req.status === 'completed').length;
  const completionRate = totalRequests > 0 ? Math.round((completedRequests / totalRequests) * 100) : 0;

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Заголовок */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-400 rounded-xl md:rounded-2xl p-4 md:p-6 text-white shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <BarChart3 className="w-6 h-6 md:w-8 md:h-8" />
          <h2 className="text-xl md:text-2xl font-semibold">Статистика и отчёты</h2>
        </div>
        <p className="text-sm md:text-base text-purple-50">
          Визуальные отчёты по заявкам всех отделов
        </p>
      </div>

      {/* Переключатель периода */}
      <div className="bg-white rounded-xl md:rounded-2xl shadow-md p-4 md:p-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-purple-600" />
          <h3 className="text-base md:text-lg font-medium text-gray-900">Период отчёта</h3>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          {(['day', 'week', 'month', 'year'] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`
                flex-1 min-w-[70px] px-4 py-2.5 rounded-lg text-sm font-medium transition-all
                ${period === p
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {periodLabels[p]}
            </button>
          ))}
        </div>
      </div>

      {/* Общая статистика */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 md:p-6 shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BarChart3 className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-sm text-gray-600">Всего заявок</span>
          </div>
          <p className="text-2xl md:text-3xl font-bold text-gray-900">{totalRequests}</p>
        </div>

        <div className="bg-white rounded-xl p-4 md:p-6 shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
            <span className="text-sm text-gray-600">В работе</span>
          </div>
          <p className="text-2xl md:text-3xl font-bold text-gray-900">
            {filteredRequests.filter(req => req.status === 'pending' || req.status === 'approved').length}
          </p>
        </div>

        <div className="bg-white rounded-xl p-4 md:p-6 shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-sm text-gray-600">Завершено</span>
          </div>
          <p className="text-2xl md:text-3xl font-bold text-gray-900">{completedRequests}</p>
        </div>
      </div>

      {/* Карточки по отделам */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {departmentStats.map((dept) => (
          <div key={dept.department} className="bg-white rounded-xl md:rounded-2xl shadow-md p-4 md:p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }} />
              <h3 className="text-lg font-semibold text-gray-900">{dept.department}</h3>
            </div>

            {/* Мини-диаграмма */}
            <div className="h-48 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[dept]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="department" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #E5E7EB', 
                      borderRadius: '8px',
                      fontSize: '12px'
                    }} 
                  />
                  <Bar dataKey="total" fill="#CBD5E1" name="Всего" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="inProgress" fill="#F59E0B" name="В работе" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="completed" fill="#10B981" name="Завершено" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Статистика числами */}
            <div className="grid grid-cols-3 gap-2">
              <div className="text-center p-2 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-600 mb-1">Всего</p>
                <p className="text-lg font-bold text-gray-900">{dept.total}</p>
              </div>
              <div className="text-center p-2 bg-orange-50 rounded-lg">
                <p className="text-xs text-orange-600 mb-1">В работе</p>
                <p className="text-lg font-bold text-orange-600">{dept.inProgress}</p>
              </div>
              <div className="text-center p-2 bg-green-50 rounded-lg">
                <p className="text-xs text-green-600 mb-1">Завершено</p>
                <p className="text-lg font-bold text-green-600">{dept.completed}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Общая круговая диаграмма */}
      <div className="bg-white rounded-xl md:rounded-2xl shadow-md p-4 md:p-6">
        <div className="flex items-center gap-3 mb-4">
          <PieChart className="w-5 h-5 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-900">Общая статистика по статусам</h3>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Круговая диаграмма */}
          <div className="w-full md:w-1/2 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPie>
                <Pie
                  data={overallStats}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {overallStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPie>
            </ResponsiveContainer>
          </div>

          {/* Процент выполнения */}
          <div className="w-full md:w-1/2 flex flex-col items-center justify-center">
            <div className="text-center mb-4">
              <p className="text-sm text-gray-600 mb-2">Общий процент завершённых заявок</p>
              <div className="relative inline-flex items-center justify-center w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#E5E7EB"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#10B981"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 56}`}
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - completionRate / 100)}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-bold text-gray-900">{completionRate}%</span>
                  <TrendingUp className="w-5 h-5 text-green-600 mt-1" />
                </div>
              </div>
            </div>

            {/* Легенда */}
            <div className="space-y-2">
              {overallStats.map((stat) => (
                <div key={stat.name} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: stat.color }} />
                  <span className="text-sm text-gray-700">{stat.name}: {stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Информационная панель */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-2">
          📊 Информация об отчёте
        </h4>
        <p className="text-xs text-blue-800">
          Данные обновляются в режиме реального времени. 
          Выберите период для просмотра статистики за последний день, неделю, месяц или год.
          Круговая диаграмма показывает распределение заявок по статусам для выбранного периода.
        </p>
      </div>
    </div>
  );
}
```

---

## <a id="itsupportform"></a>2. ITSupportForm.tsx

**Путь:** `/components/forms/ITSupportForm.tsx`

```tsx
import React, { useState } from 'react';
import { ArrowLeft, Calendar, Clock, MapPin, FileText, Laptop, AlertCircle } from 'lucide-react';

interface UserData {
  fullName: string;
  position: string;
  department: string;
  phone: string;
  office: string;
  email: string;
}

interface ITSupportFormProps {
  userData: UserData | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

const problemOptions = [
  { id: 'computer', label: 'Проблема с компьютером', icon: '💻' },
  { id: 'printer', label: 'Принтер', icon: '🖨️' },
  { id: 'monitor', label: 'Монитор', icon: '🖥️' },
  { id: 'cartridge', label: 'Замена картриджа', icon: '🖊️' },
  { id: 'internet', label: 'Проблема с интернетом', icon: '🌐' },
  { id: 'mouse_keyboard', label: 'Мышка/клавиатура', icon: '⌨️' },
  { id: 'phone', label: 'Телефон', icon: '📞' },
  { id: 'other', label: 'Другое', icon: '📋' }
];

export default function ITSupportForm({ userData, onSubmit, onCancel }: ITSupportFormProps) {
  const [selectedProblems, setSelectedProblems] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('');
  const [roomNumber, setRoomNumber] = useState(userData?.office || '');

  const handleProblemToggle = (problemId: string) => {
    setSelectedProblems(prev => 
      prev.includes(problemId)
        ? prev.filter(id => id !== problemId)
        : [...prev, problemId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedProblems.length === 0) {
      alert('Пожалуйста, выберите хотя бы одну проблему');
      return;
    }

    if (!description.trim()) {
      alert('Пожалуйста, опишите проблему');
      return;
    }

    if (!visitDate || !visitTime) {
      alert('Пожалуйста, укажите дату и время, когда вы будете в кабинете');
      return;
    }

    if (!roomNumber.trim()) {
      alert('Пожалуйста, укажите номер кабинета');
      return;
    }

    const selectedProblemLabels = selectedProblems.map(id => 
      problemOptions.find(p => p.id === id)?.label
    );

    onSubmit({
      problems: selectedProblemLabels,
      description,
      visitDate,
      visitTime,
      roomNumber
    });
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-[#F0F2F5] pb-6">
      <div className="max-w-3xl mx-auto">
        {/* Заголовок */}
        <div className="bg-white shadow-sm sticky top-0 z-10">
          <div className="flex items-center gap-3 p-4">
            <button
              onClick={onCancel}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex items-center gap-2">
              <Laptop className="w-6 h-6 text-purple-600" />
              <h1 className="text-lg md:text-xl font-semibold text-gray-900">
                Заявка на IT-поддержку
              </h1>
            </div>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* Информация о заявителе */}
          <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Информация о заявителе</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">ФИО</label>
                <input
                  type="text"
                  value={userData?.fullName || ''}
                  disabled
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Должность</label>
                <input
                  type="text"
                  value={userData?.position || ''}
                  disabled
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Департамент</label>
                <input
                  type="text"
                  value={userData?.department || ''}
                  disabled
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Телефон</label>
                <input
                  type="text"
                  value={userData?.phone || ''}
                  disabled
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Дата подачи заявки</label>
                <input
                  type="text"
                  value={new Date().toLocaleDateString('ru-RU')}
                  disabled
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900"
                />
              </div>
            </div>
          </div>

          {/* Чек-лист проблем */}
          <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="w-5 h-5 text-purple-600" />
              <h2 className="text-base font-semibold text-gray-900">
                Выберите проблему (можно несколько)
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {problemOptions.map((problem) => (
                <label
                  key={problem.id}
                  className={`
                    flex items-center gap-3 p-3 md:p-4 border-2 rounded-xl cursor-pointer transition-all
                    ${selectedProblems.includes(problem.id)
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                    }
                  `}
                >
                  <input
                    type="checkbox"
                    checked={selectedProblems.includes(problem.id)}
                    onChange={() => handleProblemToggle(problem.id)}
                    className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
                  />
                  <span className="text-2xl">{problem.icon}</span>
                  <span className={`text-sm md:text-base flex-1 ${
                    selectedProblems.includes(problem.id) ? 'text-purple-900 font-medium' : 'text-gray-700'
                  }`}>
                    {problem.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Описание проблемы */}
          <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-purple-600" />
              <h2 className="text-base font-semibold text-gray-900">Описание проблемы</h2>
            </div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Опишите проблему подробно..."
              rows={5}
              className="w-full px-3 md:px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-sm md:text-base"
            />
            <p className="text-xs text-gray-500 mt-2">
              Чем подробнее вы опишете проблему, тем быстрее мы сможем её решить
            </p>
          </div>

          {/* Дата и время визита */}
          <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-purple-600" />
              <h2 className="text-base font-semibold text-gray-900">
                Когда вы будете в кабинете?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">Дата</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    min={today}
                    className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2">Время</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="time"
                    value={visitTime}
                    onChange={(e) => setVisitTime(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Номер кабинета */}
          <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-purple-600" />
              <h2 className="text-base font-semibold text-gray-900">Номер кабинета</h2>
            </div>
            <input
              type="text"
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
              placeholder="Например: 205"
              className="w-full px-3 md:px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm md:text-base"
            />
          </div>

          {/* Информационное сообщение */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-blue-900 mb-1">
                  ⏳ Время обработки заявки
                </h4>
                <p className="text-xs text-blue-800">
                  Заявка будет обработана от 2 часов до 2 рабочих дней в зависимости от сложности. 
                  Пожалуйста, ожидайте уведомления о статусе выполнения.
                </p>
              </div>
            </div>
          </div>

          {/* Кнопки */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors font-medium"
            >
              Отменить
            </button>
            <button
              type="submit"
              onClick={handleSubmit}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-xl hover:from-purple-700 hover:to-purple-600 transition-all shadow-md hover:shadow-lg font-medium"
            >
              Отправить заявку
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
```

---

## <a id="homepage"></a>3. HomePage.tsx (Обновлена)

**Путь:** `/components/HomePage.tsx`

**Изменения:** Добавлена кнопка "Статистика и отчёты" для CEO

```tsx
import React from 'react';
import { Bell, FileText, Clock, CheckCircle, AlertCircle, BarChart3 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface Notification {
  id: number;
  type: 'approved' | 'pending' | 'completed' | 'rejected';
  title: string;
  description: string;
  time: string;
  requestId?: string;
  read: boolean;
}

interface HomePageProps {
  notifications: number;
  onViewActiveRequests: () => void;
  onViewPendingRequests: () => void;
  onViewApprovedRequests: () => void;
  onNewRequest: () => void;
  onViewNotifications: () => void;
  onNotificationClick: (notification: Notification) => void;
  recentNotifications: Notification[];
  userEmail?: string;
  onViewStatistics?: () => void;
}

export default function HomePage({ notifications, onViewActiveRequests, onViewPendingRequests, onViewApprovedRequests, onNewRequest, onViewNotifications, onNotificationClick, recentNotifications, userEmail, onViewStatistics }: HomePageProps) {
  const { t } = useLanguage();
  
  const isCEO = userEmail === 'ceo@spectrum.edu.kz';
  
  const quickStats = [
    { label: t('home.totalRequests'), value: '3', icon: FileText, color: 'bg-blue-500', onClick: onViewActiveRequests },
    { label: t('home.pendingRequests'), value: '1', icon: Clock, color: 'bg-yellow-500', onClick: onViewPendingRequests },
    { label: t('home.approvedRequests'), value: '12', icon: CheckCircle, color: 'bg-green-500', onClick: onViewApprovedRequests }
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-xl md:rounded-2xl p-4 md:p-6 text-white shadow-lg">
        <h2 className="text-xl md:text-2xl mb-1 md:mb-2">{t('home.welcome')}!</h2>
        <p className="text-sm md:text-base text-blue-50">{t('home.description')}</p>
      </div>

      {/* CEO Statistics Button */}
      {isCEO && onViewStatistics && (
        <button
          onClick={onViewStatistics}
          className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-xl transition-all text-white"
        >
          <div className="flex items-center gap-3 md:gap-4">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-white bg-opacity-20 rounded-xl flex items-center justify-center flex-shrink-0">
              <BarChart3 className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="text-lg md:text-xl font-semibold mb-1">📊 Статистика и отчёты</h3>
              <p className="text-sm md:text-base text-purple-100">
                Визуальные отчёты по всем отделам школы
              </p>
            </div>
            <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </button>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-2 md:gap-4">
        {quickStats.map((stat, index) => (
          <button 
            key={index} 
            onClick={stat.onClick}
            className="bg-white rounded-lg md:rounded-xl p-3 md:p-4 shadow-md hover:shadow-lg transition-shadow text-left"
          >
            <div className={`w-8 h-8 md:w-10 md:h-10 ${stat.color} rounded-lg flex items-center justify-center mb-2 md:mb-3`}>
              <stat.icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
            </div>
            <p className="text-lg md:text-2xl text-gray-900 mb-1">{stat.value}</p>
            <p className="text-[10px] md:text-xs text-gray-500 leading-tight">{stat.label}</p>
          </button>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-md">
        <h3 className="text-base md:text-lg text-gray-900 mb-3 md:mb-4">{t('home.quickActions')}</h3>
        <div className="grid grid-cols-2 gap-2 md:gap-3">
          <button 
            onClick={onNewRequest}
            className="flex items-center gap-2 md:gap-3 p-3 md:p-4 bg-blue-50 hover:bg-blue-100 rounded-lg md:rounded-xl transition-colors"
          >
            <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <FileText className="w-4 h-4 md:w-5 md:h-5 text-white" />
            </div>
            <span className="text-xs md:text-sm text-gray-900">{t('home.createRequest')}</span>
          </button>
          <button 
            onClick={onViewNotifications}
            className="flex items-center gap-2 md:gap-3 p-3 md:p-4 bg-green-50 hover:bg-green-100 rounded-lg md:rounded-xl transition-colors"
          >
            <div className="w-8 h-8 md:w-10 md:h-10 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <Bell className="w-4 h-4 md:w-5 md:h-5 text-white" />
            </div>
            <span className="text-xs md:text-sm text-gray-900">{t('profile.notifications')}</span>
          </button>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-xl md:rounded-2xl shadow-md overflow-hidden">
        <div className="p-4 md:p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-base md:text-lg text-gray-900">{t('home.recentActivity')}</h3>
            {notifications > 0 && (
              <span className="px-2 md:px-3 py-1 bg-red-500 text-white text-xs md:text-sm rounded-full">
                {notifications} {t('common.pending').toLowerCase()}
              </span>
            )}
          </div>
        </div>
        
        <div className="divide-y divide-gray-100">
          {recentNotifications.slice(0, 3).map((notification) => (
            <button
              key={notification.id}
              onClick={() => onNotificationClick(notification)}
              className="w-full p-3 md:p-4 hover:bg-gray-50 transition-colors text-left"
            >
              <div className="flex gap-2 md:gap-3">
                <div className={`flex-shrink-0 ${
                  notification.type === 'approved' ? 'text-green-600' :
                  notification.type === 'rejected' ? 'text-red-600' :
                  notification.type === 'completed' ? 'text-blue-600' :
                  'text-yellow-600'
                }`}>
                  {notification.type === 'approved' && <CheckCircle className="w-5 h-5 md:w-6 md:h-6" />}
                  {notification.type === 'pending' && <Clock className="w-5 h-5 md:w-6 md:h-6" />}
                  {notification.type === 'completed' && <CheckCircle className="w-5 h-5 md:w-6 md:h-6" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs md:text-sm text-gray-900 mb-1">{notification.title}</p>
                  <p className="text-xs text-gray-500 mb-1 md:mb-2">{notification.description}</p>
                  <p className="text-[10px] md:text-xs text-gray-400">{notification.time}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="p-3 md:p-4 border-t border-gray-200 text-center">
          <button 
            onClick={onViewNotifications}
            className="text-xs md:text-sm text-blue-600 hover:text-blue-700"
          >
            {t('home.viewRequests')}
          </button>
        </div>
      </div>
    </div>
  );
}
```

---

## <a id="newrequestpage"></a>4. NewRequestPage.tsx (Фрагмент изменений)

**Путь:** `/components/NewRequestPage.tsx`

**Изменения:** Добавлена IT-поддержка в список типов заявок

```tsx
// В начале файла добавить импорт:
import { Users, DoorOpen, Wrench, UserCheck, Wallet, FileSignature, Clock, Pencil, ChevronRight, ArrowLeft, Monitor } from 'lucide-react';

// В массиве allRequestTypes добавить новый элемент после 'maintenance':
const allRequestTypes = [
  // ... существующие типы
  {
    id: 'maintenance',
    title: t('requests.maintenance'),
    description: t('requests.maintenanceDesc'),
    icon: Wrench,
    color: 'bg-orange-500'
  },
  {
    id: 'it-support',
    title: 'IT-поддержка',
    description: 'Техническая поддержка компьютеров и оборудования',
    icon: Monitor,
    color: 'bg-blue-600'
  },
  // ... остальные типы
];
```

---

## <a id="adminsettings"></a>5. adminSettings.ts (Фрагмент изменений)

**Путь:** `/utils/adminSettings.ts`

**Изменения:** Добавлен маршрут согласования для IT-поддержки

```typescript
// В конце массива requestTypeSettings добавить:
{
  id: 'it-support',
  name: 'IT-поддержка',
  visibleTo: [{ type: 'position', value: 'all' }],
  initiators: [{ type: 'position', value: 'all' }],
  approvalRoute: [
    { position: 'IT Специалист', order: 1, required: true }
  ]
}
```

---

## <a id="mockdata"></a>6. mockData.ts

**Путь:** `/utils/mockData.ts`

```typescript
import { Request } from '../App';

// Mock requests для демонстрации статистики
export const mockRequests: Request[] = [
  // АХО заявки
  {
    id: '101',
    type: 'АХО',
    date: '2025-12-10',
    status: 'completed',
    details: { service: 'Электрик', location: 'Кабинет 205' },
    approvalHistory: []
  },
  {
    id: '102',
    type: 'Канцтовары',
    date: '2025-12-11',
    status: 'pending',
    details: {},
    approvalHistory: []
  },
  {
    id: '103',
    type: 'АХО',
    date: '2025-12-12',
    status: 'completed',
    details: { service: 'Сантехник', location: 'Туалет 2 этаж' },
    approvalHistory: []
  },
  
  // Бухгалтерия
  {
    id: '104',
    type: 'Аванс',
    date: '2025-12-09',
    status: 'completed',
    details: {},
    approvalHistory: []
  },
  {
    id: '105',
    type: 'Справка о зарплате',
    date: '2025-12-11',
    status: 'completed',
    details: {},
    approvalHistory: []
  },
  {
    id: '106',
    type: 'Оплата за товар',
    date: '2025-12-12',
    status: 'pending',
    details: {},
    approvalHistory: []
  },
  {
    id: '107',
    type: 'Аванс',
    date: '2025-12-13',
    status: 'pending',
    details: {},
    approvalHistory: []
  },
  
  // HR заявки
  {
    id: '108',
    type: 'Отпуск',
    date: '2025-12-08',
    status: 'completed',
    details: {},
    approvalHistory: []
  },
  {
    id: '109',
    type: 'Отгул',
    date: '2025-12-10',
    status: 'completed',
    details: {},
    approvalHistory: []
  },
  {
    id: '110',
    type: 'Отпуск',
    date: '2025-12-12',
    status: 'pending',
    details: {},
    approvalHistory: []
  },
  {
    id: '111',
    type: 'Договор ГПХ',
    date: '2025-12-13',
    status: 'approved',
    details: {},
    approvalHistory: []
  },
  
  // IT заявки
  {
    id: '112',
    type: 'IT-поддержка',
    date: '2025-12-11',
    status: 'completed',
    details: { problems: ['Проблема с компьютером'], description: 'Не включается' },
    approvalHistory: []
  },
  {
    id: '113',
    type: 'IT-поддержка',
    date: '2025-12-12',
    status: 'pending',
    details: { problems: ['Принтер'], description: 'Не печатает' },
    approvalHistory: []
  },
  {
    id: '114',
    type: 'IT-поддержка',
    date: '2025-12-13',
    status: 'completed',
    details: { problems: ['Проблема с интернетом'], description: 'Нет подключения' },
    approvalHistory: []
  },
  
  // Старые заявки для недели
  {
    id: '115',
    type: 'АХО',
    date: '2025-12-07',
    status: 'completed',
    details: {},
    approvalHistory: []
  },
  {
    id: '116',
    type: 'Аванс',
    date: '2025-12-08',
    status: 'completed',
    details: {},
    approvalHistory: []
  },
  {
    id: '117',
    type: 'Отпуск',
    date: '2025-12-06',
    status: 'completed',
    details: {},
    approvalHistory: []
  },
  {
    id: '118',
    type: 'IT-поддержка',
    date: '2025-12-09',
    status: 'completed',
    details: {},
    approvalHistory: []
  }
];
```

---

## <a id="app"></a>7. App.tsx (Ключевые изменения)

**Путь:** `/App.tsx`

### Изменения в импортах:

```typescript
import CEODashboard from './components/CEODashboard';
import ITSupportForm from './components/forms/ITSupportForm';
import { mockRequests } from './utils/mockData';
```

### Добавлен тестовый аккаунт IT специалиста:

```typescript
{
  fullName: 'Смирнов Алексей',
  position: 'IT Специалист',
  department: 'IT',
  phone: '8 701 111 22 33',
  office: '101',
  email: 'it@spectrum.edu.kz',
  password: 'AAaa1234'
}
```

### Обновлен тип currentPage:

```typescript
const [currentPage, setCurrentPage] = useState<'home' | 'new' | 'my-requests' | 'profile' | 'admin' | 'dashboard'>('home');
```

### Инициализация requests с mockData:

```typescript
const [requests, setRequests] = useState<Request[]>(mockRequests);
```

### Добавлена функция для открытия статистики:

```typescript
const handleViewStatistics = () => {
  setCurrentPage('dashboard');
};
```

### Обновлен маршрут IT-поддержки в getFirstApprover:

```typescript
const getFirstApprover = (type: string): { name: string; position: string } => {
  const routes: { [key: string]: { name: string; position: string } } = {
    // ... остальные маршруты
    'IT Поддержка': { name: 'Смирнов Алексей', position: 'IT Специалист' }
  };
  return routes[type] || { name: 'Абдулдаев Ерхан', position: 'Директор' };
};
```

### Обновлен рендеринг HomePage:

```tsx
{currentPage === 'home' && (
  <HomePage 
    notifications={userData ? getVisibleNotifications(allNotifications, userData, requests).filter(n => !n.read).length : 0}
    onViewActiveRequests={handleViewActiveRequests}
    onViewPendingRequests={handleViewPendingRequests}
    onViewApprovedRequests={handleViewApprovedRequests}
    onNewRequest={handleNewRequest}
    onViewNotifications={handleViewNotifications}
    onNotificationClick={handleNotificationClick}
    recentNotifications={userData ? getVisibleNotifications(allNotifications, userData, requests) : []}
    userEmail={userData?.email}
    onViewStatistics={handleViewStatistics}
  />
)}
```

### Добавлен рендеринг формы IT-поддержки:

```tsx
{selectedForm === 'it-support' && (
  <ITSupportForm 
    userData={userData} 
    onSubmit={(data) => handleSubmitRequest('IT Поддержка', data)} 
    onCancel={handleBack} 
  />
)}
```

### Добавлен рендеринг CEODashboard:

```tsx
{currentPage === 'dashboard' && userData?.email === 'ceo@spectrum.edu.kz' && (
  <CEODashboard requests={requests} />
)}
```

---

## 📝 Тестовые аккаунты

### CEO (доступ к статистике):
- **Email:** ceo@spectrum.edu.kz
- **Пароль:** AAaa1234

### IT Специалист (обработка IT-заявок):
- **Email:** it@spectrum.edu.kz
- **Пароль:** AAaa1234

### Другие аккаунты для тестирования:
- **Юрист:** lawyer@spectrum.edu.kz / AAaa1234
- **Зам директора:** m.alpisova@spectrum.edu.kz / AAaa1234
- **HR:** hr.int@spectrum.edu.kz / AAaa1234
- **Завхоз:** r.kunadilova@spectrum.edu.kz / AAaa1234
- **Бухгалтер:** accountant@spectrum.edu.kz / AAaa1234

---

## 🎨 Особенности дизайна

### Цветовая схема:
- **Фон приложения:** #F0F2F5 (Facebook стиль)
- **Карточки:** Белые с мягкими тенями
- **Акцент CEO Dashboard:** Фиолетовый градиент (#7C3AED)
- **Акцент IT-поддержка:** Фиолетовый (#8B5CF6)

### Отделы и их цвета в статистике:
- **АХО:** #3B82F6 (синий)
- **Бухгалтерия:** #10B981 (зеленый)
- **HR:** #F59E0B (оранжевый)
- **IT:** #8B5CF6 (фиолетовый)

---

## ✅ Функциональность

### CEO Dashboard:
✅ Переключатели периода (День, Неделя, Месяц, Год)
✅ Общая статистика (Всего, В работе, Завершено)
✅ 4 карточки по отделам с диаграммами
✅ Круговая диаграмма распределения статусов
✅ Процент завершения с визуализацией
✅ Адаптивный дизайн для mobile/desktop

### IT Support Form:
✅ Автозаполнение данных заявителя
✅ Чек-лист из 8 типов проблем (множественный выбор)
✅ Описание проблемы (обязательное поле)
✅ Выбор даты и времени визита
✅ Указание номера кабинета
✅ Валидация всех полей
✅ Информационное сообщение о времени обработки
✅ Адаптивный дизайн

### Интеграция:
✅ Кнопка статистики показывается только для CEO
✅ IT-поддержка доступна всем пользователям
✅ Маршрут согласования настроен
✅ Mock данные для демонстрации

---

## 📊 Структура проекта

```
/components
  ├── CEODashboard.tsx              (новый)
  ├── HomePage.tsx                  (обновлен)
  ├── NewRequestPage.tsx            (обновлен)
  └── /forms
      └── ITSupportForm.tsx         (новый)

/utils
  ├── adminSettings.ts              (обновлен)
  └── mockData.ts                   (новый)

App.tsx                             (обновлен)
```

---

## 🚀 Как использовать

1. **Войдите как CEO** (ceo@spectrum.edu.kz)
2. На главной странице увидите кнопку **"📊 Статистика и отчёты"**
3. Нажмите на кнопку - откроется полный дашборд
4. Переключайте периоды (День/Неделя/Месяц/Год)
5. Изучайте статистику по отделам

**Для создания IT-заявки:**
1. Войдите любым аккаунтом
2. Нажмите "Новая заявка"
3. Выберите "IT-поддержка"
4. Заполните форму и отправьте

**Для обработки IT-заявки:**
1. Войдите как IT Специалист (it@spectrum.edu.kz)
2. Перейдите в "Мои заявки"
3. Обработайте входящие заявки

---

## 📦 Зависимости

Проект использует следующие библиотеки:
- **React** - основной фреймворк
- **TypeScript** - типизация
- **Tailwind CSS** - стилизация
- **lucide-react** - иконки
- **recharts** - графики и диаграммы

---

## 📄 Лицензия

Разработано для **Spectrum International School**
© 2025 Все права защищены

---

**Документ создан:** 14 декабря 2025
**Версия:** 1.0
**Статус:** Готово к использованию ✅
