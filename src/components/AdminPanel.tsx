import React, { useState, useEffect } from 'react';
import { Settings, Search, Plus, Trash2, Edit2, ArrowUp, ArrowDown, Save, X, Eye, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ApprovalStep {
  id: string;
  name: string;
  position: string;
}

interface RequestRoute {
  requestType: string;
  icon: string;
  category: string;
  steps: ApprovalStep[];
}

// Все доступные сотрудники для назначения
const availableEmployees = [
  { name: 'Абдулдаев Ерхан', position: 'Директор' },
  { name: 'Алписова Меруерт', position: 'зам директор' },
  { name: 'Кунадилова Рахима', position: 'Завхоз' },
  { name: 'Арлан Арлан', position: 'снабженец' },
  { name: 'Айганым Айганым', position: 'HR' },
  { name: 'Иванова Анна', position: 'Бухгалтер' },
  { name: 'Петрова Мария', position: 'Руководитель отдела' },
  { name: 'Ырысбай Рахымжан', position: 'Юрист' },
  { name: 'Сидоров Сергей', position: 'Склад' },
  { name: 'Смирнов Алексей', position: 'IT Специалист' }
];

// Начальные маршруты согласования
const initialRoutes: RequestRoute[] = [
  {
    requestType: 'Пригласить гостя',
    icon: '👤',
    category: 'Общие',
    steps: [
      { id: '1', name: 'Абдулдаев Ерхан', position: 'Директор' }
    ]
  },
  {
    requestType: 'Запросить кабинет',
    icon: '🏢',
    category: 'Общие',
    steps: [
      { id: '1', name: 'Алписова Меруерт', position: 'зам директор' }
    ]
  },
  {
    requestType: 'АХО',
    icon: '🔧',
    category: 'Общие',
    steps: [
      { id: '1', name: 'Кунадилова Рахима', position: 'Завхоз' }
    ]
  },
  {
    requestType: 'Отпуск',
    icon: '🏖️',
    category: 'HR',
    steps: [
      { id: '1', name: 'Петрова Мария', position: 'Руководитель отдела' },
      { id: '2', name: 'Абдулдаев Ерхан', position: 'Директор' },
      { id: '3', name: 'Айганым Айганым', position: 'HR' },
      { id: '4', name: 'Иванова Анна', position: 'Бухгалтер' }
    ]
  },
  {
    requestType: 'Справка с места работы',
    icon: '📄',
    category: 'HR',
    steps: [
      { id: '1', name: 'Айганым Айганым', position: 'HR' }
    ]
  },
  {
    requestType: 'Аванс',
    icon: '💰',
    category: 'Бухгалтерия',
    steps: [
      { id: '1', name: 'Абдулдаев Ерхан', position: 'Директор' },
      { id: '2', name: 'Иванова Анна', position: 'Бухгалтер' }
    ]
  },
  {
    requestType: 'Справка о зарплате',
    icon: '💵',
    category: 'Бухгалтерия',
    steps: [
      { id: '1', name: 'Иванова Анна', position: 'Бухгалтер' }
    ]
  },
  {
    requestType: 'Оплата за товар',
    icon: '🛒',
    category: 'Бухгалтерия',
    steps: [
      { id: '1', name: 'Кунадилова Рахима', position: 'Завхоз' },
      { id: '2', name: 'Абдулдаев Ерхан', position: 'Директор' },
      { id: '3', name: 'Иванова Анна', position: 'Бухгалтер' }
    ]
  },
  {
    requestType: 'Оказание услуг',
    icon: '🛠️',
    category: 'Бухгалтерия',
    steps: [
      { id: '1', name: 'Арлан Арлан', position: 'снабженец' },
      { id: '2', name: 'Абдулдаев Ерхан', position: 'Директор' },
      { id: '3', name: 'Иванова Анна', position: 'Бухгалтер' }
    ]
  },
  {
    requestType: 'Договор ГПХ',
    icon: '📝',
    category: 'Бухгалтерия',
    steps: [
      { id: '1', name: 'Абдулдаев Ерхан', position: 'Директор' },
      { id: '2', name: 'Ырысбай Рахымжан', position: 'Юрист' }
    ]
  },
  {
    requestType: 'Отгул',
    icon: '📅',
    category: 'HR',
    steps: [
      { id: '1', name: 'Петрова Мария', position: 'Руководитель отдела' }
    ]
  },
  {
    requestType: 'Канцтовары',
    icon: '✏️',
    category: 'АХО',
    steps: [
      { id: '1', name: 'Кунадилова Рахима', position: 'Завхоз' },
      { id: '2', name: 'Сидоров Сергей', position: 'Склад' }
    ]
  },
  {
    requestType: 'IT Поддержка',
    icon: '💻',
    category: 'IT',
    steps: [
      { id: '1', name: 'Смирнов Алексей', position: 'IT Специалист' }
    ]
  }
];

export default function AdminPanel() {
  const { t, language } = useLanguage();
  const [routes, setRoutes] = useState<RequestRoute[]>(initialRoutes);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoute, setSelectedRoute] = useState<RequestRoute | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editingSteps, setEditingSteps] = useState<ApprovalStep[]>([]);
  const [showPreview, setShowPreview] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Загрузка сохраненных маршрутов из localStorage
  useEffect(() => {
    const savedRoutes = localStorage.getItem('approvalRoutes');
    if (savedRoutes) {
      try {
        setRoutes(JSON.parse(savedRoutes));
      } catch (e) {
        console.error('Error loading routes:', e);
      }
    }
  }, []);

  // Сохранение маршрутов в localStorage
  const saveRoutes = (updatedRoutes: RequestRoute[]) => {
    localStorage.setItem('approvalRoutes', JSON.stringify(updatedRoutes));
    setRoutes(updatedRoutes);
    setHasChanges(false);
  };

  const handleSelectRoute = (route: RequestRoute) => {
    setSelectedRoute(route);
    setEditingSteps(route.steps);
    setIsEditing(false);
    setShowPreview(false);
  };

  const handleStartEditing = () => {
    setIsEditing(true);
    setShowPreview(false);
  };

  const handleCancelEditing = () => {
    if (selectedRoute) {
      setEditingSteps(selectedRoute.steps);
    }
    setIsEditing(false);
    setHasChanges(false);
  };

  const handleAddStep = () => {
    const newStep: ApprovalStep = {
      id: Date.now().toString(),
      name: '',
      position: ''
    };
    setEditingSteps([...editingSteps, newStep]);
    setHasChanges(true);
  };

  const handleRemoveStep = (stepId: string) => {
    setEditingSteps(editingSteps.filter(step => step.id !== stepId));
    setHasChanges(true);
  };

  const handleUpdateStep = (stepId: string, field: 'name' | 'position', value: string) => {
    setEditingSteps(editingSteps.map(step => 
      step.id === stepId ? { ...step, [field]: value } : step
    ));
    setHasChanges(true);
  };

  const handleMoveStepUp = (index: number) => {
    if (index === 0) return;
    const newSteps = [...editingSteps];
    [newSteps[index - 1], newSteps[index]] = [newSteps[index], newSteps[index - 1]];
    setEditingSteps(newSteps);
    setHasChanges(true);
  };

  const handleMoveStepDown = (index: number) => {
    if (index === editingSteps.length - 1) return;
    const newSteps = [...editingSteps];
    [newSteps[index], newSteps[index + 1]] = [newSteps[index + 1], newSteps[index]];
    setEditingSteps(newSteps);
    setHasChanges(true);
  };

  const handleSaveChanges = () => {
    if (!selectedRoute) return;

    const updatedRoutes = routes.map(route =>
      route.requestType === selectedRoute.requestType
        ? { ...route, steps: editingSteps }
        : route
    );

    saveRoutes(updatedRoutes);
    setSelectedRoute({ ...selectedRoute, steps: editingSteps });
    setIsEditing(false);
    setHasChanges(false);
  };

  const handleSelectEmployee = (stepId: string, employee: { name: string; position: string }) => {
    setEditingSteps(editingSteps.map(step =>
      step.id === stepId
        ? { ...step, name: employee.name, position: employee.position }
        : step
    ));
    setHasChanges(true);
  };

  const filteredRoutes = routes.filter(route =>
    route.requestType.toLowerCase().includes(searchQuery.toLowerCase()) ||
    route.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = Array.from(new Set(routes.map(r => r.category)));

  return (
    <div className="min-h-screen bg-[#F0F2F5] pb-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-400 rounded-xl md:rounded-2xl p-4 md:p-6 text-white shadow-lg mb-4 md:mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <Settings className="w-6 h-6 md:w-7 md:h-7" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl">Админ-панель</h1>
            <p className="text-sm md:text-base text-orange-50 mt-1">
              Управление маршрутами согласования заявок
            </p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl md:rounded-2xl p-3 md:p-4 shadow-md mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Поиск по типу заявки..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 md:py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm md:text-base"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Side: Request Types List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl md:rounded-2xl shadow-md overflow-hidden">
            <div className="p-4 border-b border-gray-100">
              <h2 className="text-lg text-gray-900">Типы заявок ({filteredRoutes.length})</h2>
            </div>
            <div className="overflow-y-auto max-h-[600px]">
              {categories.map(category => {
                const categoryRoutes = filteredRoutes.filter(r => r.category === category);
                if (categoryRoutes.length === 0) return null;

                return (
                  <div key={category}>
                    <div className="px-4 py-2 bg-gray-50 border-b border-gray-100">
                      <p className="text-xs text-gray-600">{category}</p>
                    </div>
                    {categoryRoutes.map(route => (
                      <button
                        key={route.requestType}
                        onClick={() => handleSelectRoute(route)}
                        className={`w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors border-b border-gray-100 text-left ${
                          selectedRoute?.requestType === route.requestType ? 'bg-orange-50' : ''
                        }`}
                      >
                        <span className="text-2xl">{route.icon}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-900 truncate">{route.requestType}</p>
                          <p className="text-xs text-gray-500">{route.steps.length} этапов</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      </button>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Route Editor */}
        <div className="lg:col-span-2">
          {selectedRoute ? (
            <div className="bg-white rounded-xl md:rounded-2xl shadow-md overflow-hidden">
              {/* Header */}
              <div className="p-4 md:p-6 border-b border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl md:text-4xl">{selectedRoute.icon}</span>
                    <div>
                      <h2 className="text-xl md:text-2xl text-gray-900">{selectedRoute.requestType}</h2>
                      <p className="text-sm text-gray-500">{selectedRoute.category}</p>
                    </div>
                  </div>
                  {!isEditing && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => setShowPreview(!showPreview)}
                        className="px-3 md:px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors flex items-center gap-2 text-sm"
                      >
                        <Eye className="w-4 h-4" />
                        <span className="hidden md:inline">Превью</span>
                      </button>
                      <button
                        onClick={handleStartEditing}
                        className="px-3 md:px-4 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors flex items-center gap-2 text-sm"
                      >
                        <Edit2 className="w-4 h-4" />
                        <span className="hidden md:inline">Редактировать</span>
                      </button>
                    </div>
                  )}
                </div>

                {isEditing && hasChanges && (
                  <div className="flex items-center gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-xl text-sm">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                    <p className="text-yellow-800">Несохраненные изменения</p>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4 md:p-6">
                {showPreview ? (
                  /* Preview Mode */
                  <div className="space-y-3">
                    <h3 className="text-lg text-gray-900 mb-4">Визуальный маршрут согласования</h3>
                    {editingSteps.map((step, index) => (
                      <div key={step.id} className="relative">
                        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                          <div className="flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{step.name || 'Не указано'}</p>
                            <p className="text-xs text-gray-500">{step.position || 'Не указано'}</p>
                          </div>
                        </div>
                        {index < editingSteps.length - 1 && (
                          <div className="ml-4 my-1 w-0.5 h-4 bg-gray-300"></div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : isEditing ? (
                  /* Edit Mode */
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg text-gray-900">Этапы согласования</h3>
                      <button
                        onClick={handleAddStep}
                        className="px-3 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors flex items-center gap-2 text-sm"
                      >
                        <Plus className="w-4 h-4" />
                        Добавить этап
                      </button>
                    </div>

                    {editingSteps.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <p>Нет этапов согласования</p>
                        <button
                          onClick={handleAddStep}
                          className="mt-4 px-4 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600"
                        >
                          Добавить первый этап
                        </button>
                      </div>
                    ) : (
                      editingSteps.map((step, index) => (
                        <div key={step.id} className="p-4 border border-gray-200 rounded-xl space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-gray-600">Этап {index + 1}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleMoveStepUp(index)}
                                disabled={index === 0}
                                className={`p-1.5 rounded-lg transition-colors ${
                                  index === 0
                                    ? 'text-gray-300 cursor-not-allowed'
                                    : 'text-gray-600 hover:bg-gray-100'
                                }`}
                              >
                                <ArrowUp className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleMoveStepDown(index)}
                                disabled={index === editingSteps.length - 1}
                                className={`p-1.5 rounded-lg transition-colors ${
                                  index === editingSteps.length - 1
                                    ? 'text-gray-300 cursor-not-allowed'
                                    : 'text-gray-600 hover:bg-gray-100'
                                }`}
                              >
                                <ArrowDown className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleRemoveStep(step.id)}
                                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs text-gray-600 mb-1">ФИО сотрудника</label>
                              <select
                                value={step.name}
                                onChange={(e) => {
                                  const employee = availableEmployees.find(emp => emp.name === e.target.value);
                                  if (employee) {
                                    handleSelectEmployee(step.id, employee);
                                  }
                                }}
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                              >
                                <option value="">Выберите сотрудника</option>
                                {availableEmployees.map(emp => (
                                  <option key={emp.name} value={emp.name}>
                                    {emp.name}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs text-gray-600 mb-1">Должность</label>
                              <input
                                type="text"
                                value={step.position}
                                readOnly
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-gray-50 text-sm"
                              />
                            </div>
                          </div>
                        </div>
                      ))
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4 border-t border-gray-200">
                      <button
                        onClick={handleSaveChanges}
                        disabled={!hasChanges || editingSteps.some(step => !step.name || !step.position)}
                        className={`flex-1 px-4 py-3 rounded-xl text-white font-medium transition-colors flex items-center justify-center gap-2 ${
                          !hasChanges || editingSteps.some(step => !step.name || !step.position)
                            ? 'bg-gray-300 cursor-not-allowed'
                            : 'bg-green-500 hover:bg-green-600'
                        }`}
                      >
                        <Save className="w-5 h-5" />
                        Сохранить изменения
                      </button>
                      <button
                        onClick={handleCancelEditing}
                        className="px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                      >
                        <X className="w-5 h-5" />
                        Отмена
                      </button>
                    </div>
                  </div>
                ) : (
                  /* View Mode */
                  <div className="space-y-3">
                    <h3 className="text-lg text-gray-900 mb-4">Текущий маршрут согласования</h3>
                    {editingSteps.map((step, index) => (
                      <div key={step.id} className="relative">
                        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                          <div className="flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{step.name}</p>
                            <p className="text-xs text-gray-500">{step.position}</p>
                          </div>
                        </div>
                        {index < editingSteps.length - 1 && (
                          <div className="ml-4 my-1 w-0.5 h-4 bg-gray-300"></div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl md:rounded-2xl shadow-md p-8 text-center">
              <Settings className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Выберите тип заявки для просмотра и редактирования маршрута</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
