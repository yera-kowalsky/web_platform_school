import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, User, Mail, Lock, Briefcase, Phone, MapPin } from 'lucide-react';

interface UserData {
  fullName: string;
  position: string;
  department: string;
  phone: string;
  office: string;
  email: string;
  password: string;
}

interface UserManagementProps {
  users: UserData[];
  onUpdateUsers: (users: UserData[]) => void;
}

export default function UserManagement({ users, onUpdateUsers }: UserManagementProps) {
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [editingUser, setEditingUser] = useState<string | null>(null);
  const [formData, setFormData] = useState<UserData>({
    fullName: '',
    position: '',
    department: '',
    phone: '',
    office: '',
    email: '',
    password: ''
  });

  const positions = [
    'Директор',
    'HR Менеджер',
    'Бухгалтер',
    'Завхоз',
    'Охрана',
    'Учитель',
    'Зам. по учебной части',
    'Офис-менеджер',
    'Сотрудник'
  ];

  const handleAddUser = () => {
    if (!formData.email || !formData.password || !formData.fullName) {
      alert('Заполните все обязательные поля');
      return;
    }

    // Check if email already exists
    if (users.some(u => u.email === formData.email)) {
      alert('Пользователь с таким email уже существует');
      return;
    }

    const newUsers = [...users, formData];
    onUpdateUsers(newUsers);
    setFormData({
      fullName: '',
      position: '',
      department: '',
      phone: '',
      office: '',
      email: '',
      password: ''
    });
    setIsAddingUser(false);
  };

  const handleEditUser = (email: string) => {
    const user = users.find(u => u.email === email);
    if (user) {
      setFormData(user);
      setEditingUser(email);
    }
  };

  const handleUpdateUser = () => {
    if (!formData.email || !formData.fullName) {
      alert('Заполните все обязательные поля');
      return;
    }

    const newUsers = users.map(u => 
      u.email === editingUser ? formData : u
    );
    onUpdateUsers(newUsers);
    setFormData({
      fullName: '',
      position: '',
      department: '',
      phone: '',
      office: '',
      email: '',
      password: ''
    });
    setEditingUser(null);
  };

  const handleDeleteUser = (email: string) => {
    if (email === 'ceo@spectrum.edu.kz') {
      alert('Нельзя удалить аккаунт суперадмина');
      return;
    }

    if (confirm('Вы уверены, что хотите удалить этого пользователя?')) {
      const newUsers = users.filter(u => u.email !== email);
      onUpdateUsers(newUsers);
    }
  };

  const handleCancel = () => {
    setFormData({
      fullName: '',
      position: '',
      department: '',
      phone: '',
      office: '',
      email: '',
      password: ''
    });
    setIsAddingUser(false);
    setEditingUser(null);
  };

  return (
    <div className="space-y-4">
      {/* Add User Button */}
      {!isAddingUser && !editingUser && (
        <button
          onClick={() => setIsAddingUser(true)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Добавить пользователя
        </button>
      )}

      {/* Add/Edit Form */}
      {(isAddingUser || editingUser) && (
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 md:p-6">
          <h3 className="text-lg text-gray-900 mb-4">
            {isAddingUser ? 'Добавить нового пользователя' : 'Редактировать пользователя'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <User className="w-4 h-4" />
                Ф.И.О. <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Иванов Иван Иванович"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <Mail className="w-4 h-4" />
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="user@spectrum.edu.kz"
                disabled={!!editingUser}
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <Lock className="w-4 h-4" />
                Пароль <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Введите пароль"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <Briefcase className="w-4 h-4" />
                Должность
              </label>
              <select
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Выберите должность</option>
                {positions.map(pos => (
                  <option key={pos} value={pos}>{pos}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <Briefcase className="w-4 h-4" />
                Отдел
              </label>
              <input
                type="text"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Название отдела"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <Phone className="w-4 h-4" />
                Телефон
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="+7 (777) 123-45-67"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <MapPin className="w-4 h-4" />
                Кабинет
              </label>
              <input
                type="text"
                value={formData.office}
                onChange={(e) => setFormData({ ...formData, office: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Номер кабинета"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={isAddingUser ? handleAddUser : handleUpdateUser}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <Save className="w-4 h-4" />
              {isAddingUser ? 'Добавить' : 'Сохранить'}
            </button>
            <button
              onClick={handleCancel}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Users List */}
      <div className="space-y-3">
        <h3 className="text-sm text-gray-600">
          Всего пользователей: {users.length}
        </h3>
        
        {users.map((user) => (
          <div
            key={user.email}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <h4 className="text-sm text-gray-900 truncate">{user.fullName}</h4>
                  {user.email === 'ceo@spectrum.edu.kz' && (
                    <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded">
                      Суперадмин
                    </span>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3 h-3" />
                    <span className="truncate">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-3 h-3" />
                    <span className="truncate">{user.position || 'Не указано'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3 h-3" />
                    <span>{user.phone || 'Не указано'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3 h-3" />
                    <span>{user.office || 'Не указано'}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => handleEditUser(user.email)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Редактировать"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                {user.email !== 'ceo@spectrum.edu.kz' && (
                  <button
                    onClick={() => handleDeleteUser(user.email)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Удалить"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
