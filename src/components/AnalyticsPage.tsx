import React, { useState, useMemo } from 'react';
import { BarChart3, Filter, TrendingUp, Users, Clock, CheckCircle, XCircle, Download, Calendar } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { Request } from '../App';

interface AnalyticsPageProps {
  requests: Request[];
}

type TimeFilter = 'week' | 'month' | 'quarter' | 'year' | 'all';
type StatusFilter = 'all' | 'pending' | 'approved' | 'completed' | 'rejected';
type DepartmentFilter = 'all' | 'АХО' | 'Бухгалтерия' | 'HR' | 'IT';

export default function AnalyticsPage({ requests }: AnalyticsPageProps) {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('month');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [departmentFilter, setDepartmentFilter] = useState<DepartmentFilter>('all');
  const [showFilters, setShowFilters] = useState(false);

  // Фильтрация данных
  const filteredData = useMemo(() => {
    let filtered = [...requests];

    // Фильтр по времени
    const now = new Date();
    const filterDate = new Date();
    
    switch (timeFilter) {
      case 'week':
        filterDate.setDate(now.getDate() - 7);
        break;
      case 'month':
        filterDate.setMonth(now.getMonth() - 1);
        break;
      case 'quarter':
        filterDate.setMonth(now.getMonth() - 3);
        break;
      case 'year':
        filterDate.setFullYear(now.getFullYear() - 1);
        break;
      case 'all':
        filterDate.setFullYear(2000);
        break;
    }
    
    filtered = filtered.filter(req => new Date(req.date) >= filterDate);

    // Фильтр по статусу
    if (statusFilter !== 'all') {
      filtered = filtered.filter(req => req.status === statusFilter);
    }

    // Фильтр по отделу
    if (departmentFilter !== 'all') {
      const departmentTypes: { [key: string]: string[] } = {
        'АХО': ['АХО', 'Запросить кабинет', 'Канцтовары'],
        'Бухгалтерия': ['Аванс', 'Справка о зарплате', 'Оплата за товар'],
        'HR': ['Отпуск', 'Договор ГПХ', 'Отгул'],
        'IT': ['IT-поддержка']
      };
      filtered = filtered.filter(req => departmentTypes[departmentFilter]?.includes(req.type));
    }

    return filtered;
  }, [requests, timeFilter, statusFilter, departmentFilter]);

  // Статистика по отделам
  const departmentData = useMemo(() => {
    const departments = [
      { name: 'АХО', types: ['АХО', 'Запросить кабинет', 'Канцтовары'], color: '#3B82F6' },
      { name: 'Бухгалтерия', types: ['Аванс', 'Справка о зарплате', 'Оплата за товар'], color: '#10B981' },
      { name: 'HR', types: ['Отпуск', 'Договор ГПХ', 'Отгул'], color: '#F59E0B' },
      { name: 'IT', types: ['IT-поддержка'], color: '#8B5CF6' }
    ];

    return departments.map(dept => {
      const deptRequests = filteredData.filter(req => dept.types.includes(req.type));
      return {
        название: dept.name,
        всего: deptRequests.length,
        завершено: deptRequests.filter(r => r.status === 'completed').length,
        вРаботе: deptRequests.filter(r => r.status === 'pending' || r.status === 'approved').length,
        отклонено: deptRequests.filter(r => r.status === 'rejected').length,
        color: dept.color
      };
    });
  }, [filteredData]);

  // Статистика по типам заявок
  const requestTypeData = useMemo(() => {
    const types: { [key: string]: number } = {};
    
    filteredData.forEach(req => {
      types[req.type] = (types[req.type] || 0) + 1;
    });

    return Object.entries(types)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10);
  }, [filteredData]);

  // Данные по времени обработки
  const resolutionTimeData = useMemo(() => {
    const departments = ['АХО', 'Бухгалтерия', 'HR', 'IT'];
    const departmentTypes: { [key: string]: string[] } = {
      'АХО': ['АХО', 'Запросить кабинет', 'Канцтовары'],
      'Бухгалтерия': ['Аванс', 'Справка о зарплате', 'Оплата за товар'],
      'HR': ['Отпуск', 'Договор ГПХ', 'Отгул'],
      'IT': ['IT-поддержка']
    };

    return departments.map(dept => {
      const deptRequests = filteredData.filter(req => 
        departmentTypes[dept]?.includes(req.type) && 
        req.status === 'completed' && 
        req.approvalHistory.length >= 2
      );

      if (deptRequests.length === 0) {
        return { отдел: dept, часов: 0 };
      }

      const avgTime = deptRequests.reduce((sum, req) => {
        const start = new Date(req.approvalHistory[0].timestamp);
        const end = new Date(req.approvalHistory[req.approvalHistory.length - 1].timestamp);
        return sum + (end.getTime() - start.getTime()) / (1000 * 60 * 60);
      }, 0) / deptRequests.length;

      return { отдел: dept, часов: Math.round(avgTime) };
    });
  }, [filteredData]);

  // Тренд по неделям/месяцам
  const trendData = useMemo(() => {
    const data: { период: string; заявки: number }[] = [];
    const now = new Date();
    
    if (timeFilter === 'week' || timeFilter === 'month') {
      const days = timeFilter === 'week' ? 7 : 30;
      for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(now.getDate() - i);
        const count = filteredData.filter(req => {
          const reqDate = new Date(req.date);
          return reqDate.toDateString() === date.toDateString();
        }).length;
        data.push({ 
          период: date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }), 
          заявки: count 
        });
      }
    } else {
      const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
      for (let i = 11; i >= 0; i--) {
        const date = new Date();
        date.setMonth(now.getMonth() - i);
        const count = filteredData.filter(req => {
          const reqDate = new Date(req.date);
          return reqDate.getMonth() === date.getMonth() && 
                 reqDate.getFullYear() === date.getFullYear();
        }).length;
        data.push({ период: months[date.getMonth()], заявки: count });
      }
    }
    
    return data;
  }, [filteredData, timeFilter]);

  // Общая статистика
  const stats = useMemo(() => ({
    total: filteredData.length,
    completed: filteredData.filter(r => r.status === 'completed').length,
    pending: filteredData.filter(r => r.status === 'pending' || r.status === 'approved').length,
    rejected: filteredData.filter(r => r.status === 'rejected').length,
    completionRate: filteredData.length > 0 
      ? Math.round((filteredData.filter(r => r.status === 'completed').length / filteredData.length) * 100) 
      : 0
  }), [filteredData]);

  const statusColors: { [key: string]: string } = {
    completed: '#10B981',
    pending: '#F59E0B',
    rejected: '#EF4444'
  };

  const handleExport = () => {
    // Функция экспорта данных (можно доработать)
    alert('Экспорт данных в разработке');
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Заголовок */}
      <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <BarChart3 className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl text-gray-900">Аналитика</h1>
              <p className="text-sm md:text-base text-gray-500 mt-1">
                Детальная статистика по отделам
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all ${
                showFilters 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Filter className="w-4 h-4" />
              Фильтры
            </button>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 font-medium transition-all"
            >
              <Download className="w-4 h-4" />
              Экспорт
            </button>
          </div>
        </div>

        {/* Панель фильтров */}
        {showFilters && (
          <div className="mt-6 p-5 bg-gray-50 rounded-xl space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Период */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Период
                </label>
                <select
                  value={timeFilter}
                  onChange={(e) => setTimeFilter(e.target.value as TimeFilter)}
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="week">Неделя</option>
                  <option value="month">Месяц</option>
                  <option value="quarter">Квартал</option>
                  <option value="year">Год</option>
                  <option value="all">Всё время</option>
                </select>
              </div>

              {/* Статус */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <CheckCircle className="w-4 h-4 inline mr-1" />
                  Статус
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="all">Все статусы</option>
                  <option value="pending">На рассмотрении</option>
                  <option value="approved">Одобрено</option>
                  <option value="completed">Завершено</option>
                  <option value="rejected">Отклонено</option>
                </select>
              </div>

              {/* Отдел */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Users className="w-4 h-4 inline mr-1" />
                  Отдел
                </label>
                <select
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value as DepartmentFilter)}
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="all">Все отделы</option>
                  <option value="АХО">АХО</option>
                  <option value="Бухгалтерия">Бухгалтерия</option>
                  <option value="HR">HR</option>
                  <option value="IT">IT</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <p className="text-sm text-gray-600">
                Найдено: <span className="font-medium text-gray-900">{filteredData.length}</span> заявок
              </p>
              <button
                onClick={() => {
                  setTimeFilter('month');
                  setStatusFilter('all');
                  setDepartmentFilter('all');
                }}
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
              >
                Сбросить фильтры
              </button>
            </div>
          </div>
        )}
      </div>

      {/* KPI карточки */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Всего</p>
          <p className="text-2xl md:text-3xl text-gray-900">{stats.total}</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Завершено</p>
          <p className="text-2xl md:text-3xl text-gray-900">{stats.completed}</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">В работе</p>
          <p className="text-2xl md:text-3xl text-gray-900">{stats.pending}</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
              <XCircle className="w-5 h-5 text-red-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Отклонено</p>
          <p className="text-2xl md:text-3xl text-gray-900">{stats.rejected}</p>
        </div>
      </div>

      {/* График тренда */}
      <div className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-5 h-5 text-indigo-600" />
          <h3 className="text-lg text-gray-900">Динамика заявок</h3>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorTrend" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis dataKey="период" tick={{ fontSize: 12, fill: '#9CA3AF' }} />
              <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #E5E7EB', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }} 
              />
              <Area type="monotone" dataKey="заявки" stroke="#6366F1" strokeWidth={2} fill="url(#colorTrend)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Два графика рядом */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Статистика по отделам */}
        <div className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg text-gray-900">По отделам</h3>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey="название" tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #E5E7EB', 
                    borderRadius: '12px'
                  }} 
                />
                <Legend />
                <Bar dataKey="завершено" fill="#10B981" radius={[8, 8, 0, 0]} />
                <Bar dataKey="вРаботе" fill="#F59E0B" radius={[8, 8, 0, 0]} />
                <Bar dataKey="отклонено" fill="#EF4444" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Время обработки */}
        <div className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg text-gray-900">Время обработки (часы)</h3>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={resolutionTimeData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                <YAxis dataKey="отдел" type="category" tick={{ fontSize: 12, fill: '#9CA3AF' }} width={100} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #E5E7EB', 
                    borderRadius: '12px'
                  }} 
                />
                <Bar dataKey="часов" fill="#8B5CF6" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Топ типов заявок */}
      <div className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <BarChart3 className="w-5 h-5 text-indigo-600" />
          <h3 className="text-lg text-gray-900">Топ-10 типов заявок</h3>
        </div>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={requestTypeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9CA3AF' }} angle={-45} textAnchor="end" height={100} />
              <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #E5E7EB', 
                  borderRadius: '12px'
                }} 
              />
              <Bar dataKey="value" fill="#6366F1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
