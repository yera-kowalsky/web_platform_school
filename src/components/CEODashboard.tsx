import React, { useState, useMemo } from 'react';
import { BarChart3, TrendingUp, TrendingDown, Clock, CheckCircle, XCircle, AlertCircle, Calendar, Users, Zap } from 'lucide-react';
import { LineChart, Line, PieChart as RechartsPie, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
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

  // Вычисление тренда (сравнение с предыдущим периодом)
  const trendData = useMemo(() => {
    const now = new Date();
    const currentPeriodStart = new Date();
    const previousPeriodStart = new Date();
    const previousPeriodEnd = new Date();

    switch (period) {
      case 'day':
        currentPeriodStart.setDate(now.getDate() - 1);
        previousPeriodStart.setDate(now.getDate() - 2);
        previousPeriodEnd.setDate(now.getDate() - 1);
        break;
      case 'week':
        currentPeriodStart.setDate(now.getDate() - 7);
        previousPeriodStart.setDate(now.getDate() - 14);
        previousPeriodEnd.setDate(now.getDate() - 7);
        break;
      case 'month':
        currentPeriodStart.setMonth(now.getMonth() - 1);
        previousPeriodStart.setMonth(now.getMonth() - 2);
        previousPeriodEnd.setMonth(now.getMonth() - 1);
        break;
      case 'year':
        currentPeriodStart.setFullYear(now.getFullYear() - 1);
        previousPeriodStart.setFullYear(now.getFullYear() - 2);
        previousPeriodEnd.setFullYear(now.getFullYear() - 1);
        break;
    }

    const currentTotal = requests.filter(req => {
      const date = new Date(req.date);
      return date >= currentPeriodStart && date <= now;
    }).length;

    const previousTotal = requests.filter(req => {
      const date = new Date(req.date);
      return date >= previousPeriodStart && date < previousPeriodEnd;
    }).length;

    const change = previousTotal > 0 ? ((currentTotal - previousTotal) / previousTotal) * 100 : 0;

    return { current: currentTotal, previous: previousTotal, change: Math.round(change) };
  }, [requests, period]);

  // Данные для графика тренда по времени
  const timeSeriesData = useMemo(() => {
    const data: { name: string; заявки: number }[] = [];
    const now = new Date();
    
    if (period === 'week') {
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(now.getDate() - i);
        const dayName = date.toLocaleDateString('ru-RU', { weekday: 'short' });
        const count = requests.filter(req => {
          const reqDate = new Date(req.date);
          return reqDate.toDateString() === date.toDateString();
        }).length;
        data.push({ name: dayName, заявки: count });
      }
    } else if (period === 'month') {
      for (let i = 29; i >= 0; i -= 5) {
        const date = new Date();
        date.setDate(now.getDate() - i);
        const dayNum = date.getDate();
        const count = requests.filter(req => {
          const reqDate = new Date(req.date);
          return Math.abs(reqDate.getDate() - dayNum) <= 2 && 
                 reqDate.getMonth() === date.getMonth();
        }).length;
        data.push({ name: `${dayNum}`, заявки: count });
      }
    } else if (period === 'year') {
      const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
      for (let i = 11; i >= 0; i--) {
        const date = new Date();
        date.setMonth(now.getMonth() - i);
        const monthName = months[date.getMonth()];
        const count = requests.filter(req => {
          const reqDate = new Date(req.date);
          return reqDate.getMonth() === date.getMonth() && 
                 reqDate.getFullYear() === date.getFullYear();
        }).length;
        data.push({ name: monthName, заявки: count });
      }
    }
    
    return data;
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

  // Средний срок обработки заявок
  const averageResolutionTime = useMemo(() => {
    const completedWithHistory = filteredRequests.filter(req => 
      req.status === 'completed' && req.approvalHistory.length >= 2
    );
    
    if (completedWithHistory.length === 0) return 0;
    
    const totalHours = completedWithHistory.reduce((sum, req) => {
      const start = new Date(req.approvalHistory[0].timestamp);
      const end = new Date(req.approvalHistory[req.approvalHistory.length - 1].timestamp);
      const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
      return sum + hours;
    }, 0);
    
    return Math.round(totalHours / completedWithHistory.length);
  }, [filteredRequests]);

  const periodLabels = {
    day: 'День',
    week: 'Неделя',
    month: 'Месяц',
    year: 'Год'
  };

  const totalRequests = filteredRequests.length;
  const completedRequests = filteredRequests.filter(req => req.status === 'completed').length;
  const pendingRequests = filteredRequests.filter(req => req.status === 'pending' || req.status === 'approved').length;
  const rejectedRequests = filteredRequests.filter(req => req.status === 'rejected').length;
  const completionRate = totalRequests > 0 ? Math.round((completedRequests / totalRequests) * 100) : 0;

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Заголовок в стиле Apple */}
      <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
        <div className="flex items-center gap-4 mb-3">
          <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
            <BarChart3 className="w-6 h-6 md:w-7 md:h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl text-gray-900">Статистика и отчёты</h1>
            <p className="text-sm md:text-base text-gray-500 mt-1">
              Аналитика по всем отделам школы
            </p>
          </div>
        </div>
      </div>

      {/* Переключатель периода в стиле Apple */}
      <div className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
        <div className="flex items-center gap-3 mb-5">
          <Calendar className="w-5 h-5 text-gray-400" />
          <h3 className="text-lg text-gray-900">Период отчёта</h3>
        </div>
        
        <div className="inline-flex bg-gray-100 rounded-xl p-1">
          {(['day', 'week', 'month', 'year'] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`
                px-6 py-2.5 rounded-lg text-sm font-medium transition-all
                ${period === p
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
                }
              `}
            >
              {periodLabels[p]}
            </button>
          ))}
        </div>
      </div>

      {/* KPI карточки в стиле Apple */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Всего заявок с трендом */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
            {trendData.change !== 0 && (
              <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                trendData.change > 0 
                  ? 'bg-green-50 text-green-700' 
                  : 'bg-red-50 text-red-700'
              }`}>
                {trendData.change > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {Math.abs(trendData.change)}%
              </div>
            )}
          </div>
          <p className="text-sm text-gray-600 mb-1">Всего заявок</p>
          <p className="text-3xl text-gray-900 mb-1">{totalRequests}</p>
          <p className="text-xs text-gray-400">За выбранный период</p>
        </div>

        {/* Завершено */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="px-2.5 py-1 bg-green-50 rounded-full">
              <p className="text-xs font-medium text-green-700">{completionRate}%</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Завершено</p>
          <p className="text-3xl text-gray-900 mb-1">{completedRequests}</p>
          
          {/* Прогресс-бар в стиле Apple */}
          <div className="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        {/* В работе */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            {pendingRequests > 0 && (
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
            )}
          </div>
          <p className="text-sm text-gray-600 mb-1">В работе</p>
          <p className="text-3xl text-gray-900 mb-1">{pendingRequests}</p>
          
          {/* Прогресс-бар */}
          <div className="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-orange-500 to-orange-400 rounded-full transition-all duration-500"
              style={{ width: `${totalRequests > 0 ? (pendingRequests / totalRequests) * 100 : 0}%` }}
            />
          </div>
        </div>

        {/* Среднее время обработки */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Среднее время</p>
          <p className="text-3xl text-gray-900 mb-1">{averageResolutionTime}ч</p>
          <p className="text-xs text-gray-400">Обработки заявки</p>
        </div>
      </div>

      {/* График тренда по времени в стиле Apple */}
      <div className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg text-gray-900">Динамика заявок</h3>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timeSeriesData}>
              <defs>
                <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 12, fill: '#9CA3AF' }}
                axisLine={{ stroke: '#E5E7EB' }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 12, fill: '#9CA3AF' }}
                axisLine={{ stroke: '#E5E7EB' }}
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #E5E7EB', 
                  borderRadius: '12px',
                  fontSize: '14px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }} 
              />
              <Area 
                type="monotone" 
                dataKey="заявки" 
                stroke="#3B82F6" 
                strokeWidth={2}
                fill="url(#colorRequests)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Статистика по отделам */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {departmentStats.map((dept) => (
          <div key={dept.department} className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }} />
              <h3 className="text-lg text-gray-900">{dept.department}</h3>
            </div>

            <div className="h-48 mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[dept]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                  <XAxis dataKey="department" tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #E5E7EB', 
                      borderRadius: '12px',
                      fontSize: '12px'
                    }} 
                  />
                  <Bar dataKey="total" fill="#E5E7EB" name="Всего" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="inProgress" fill="#F59E0B" name="В работе" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="completed" fill="#10B981" name="Завершено" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Статистика числами с прогресс-барами */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Всего</span>
                <span className="text-base font-medium text-gray-900">{dept.total}</span>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">В работе</span>
                  <span className="text-sm font-medium text-orange-600">{dept.inProgress}</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-orange-500 rounded-full transition-all duration-500"
                    style={{ width: `${dept.total > 0 ? (dept.inProgress / dept.total) * 100 : 0}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Завершено</span>
                  <span className="text-sm font-medium text-green-600">{dept.completed}</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-green-500 rounded-full transition-all duration-500"
                    style={{ width: `${dept.total > 0 ? (dept.completed / dept.total) * 100 : 0}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Общая круговая диаграмма */}
      <div className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-purple-600" />
          </div>
          <h3 className="text-lg text-gray-900">Общая статистика по статусам</h3>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8">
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

          {/* Легенда и процент выполнения */}
          <div className="w-full md:w-1/2 flex flex-col gap-6">
            {/* Процент выполнения с круговым прогресс-баром */}
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-4">Процент завершённых заявок</p>
              <div className="relative inline-flex items-center justify-center w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#F3F4F6"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#10B981"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 56}`}
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - completionRate / 100)}`}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl text-gray-900">{completionRate}%</span>
                  <TrendingUp className="w-4 h-4 text-green-600 mt-1" />
                </div>
              </div>
            </div>

            {/* Легенда */}
            <div className="space-y-3">
              {overallStats.map((stat) => (
                <div key={stat.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: stat.color }} />
                    <span className="text-sm text-gray-700">{stat.name}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
