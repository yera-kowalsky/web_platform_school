import React, { useState } from 'react';
import { User, Briefcase, Phone, MapPin, Mail, Lock, Save, Edit2, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface UserData {
  fullName: string;
  position: string;
  department: string;
  phone: string;
  office: string;
  email: string;
}

interface ProfilePageProps {
  userData: UserData;
  onUpdateProfile: (userData: UserData) => void;
  onUpdatePassword: (oldPassword: string, newPassword: string) => void;
}

export default function ProfilePage({ userData, onUpdateProfile, onUpdatePassword }: ProfilePageProps) {
  const { t } = useLanguage();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  
  const [profileForm, setProfileForm] = useState(userData);
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successMessage, setSuccessMessage] = useState('');

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!profileForm.fullName.trim()) {
      newErrors.fullName = 'Введите ФИО';
    }
    if (!profileForm.position.trim()) {
      newErrors.position = 'Укажите должность';
    }
    if (!profileForm.department.trim()) {
      newErrors.department = 'Укажите отдел';
    }
    if (!profileForm.phone.trim()) {
      newErrors.phone = 'Введите телефон';
    }
    if (!profileForm.office.trim()) {
      newErrors.office = 'Укажите кабинет';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onUpdateProfile(profileForm);
    setIsEditingProfile(false);
    setSuccessMessage('Профиль успешно обновлен');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!passwordForm.oldPassword) {
      newErrors.oldPassword = 'Введите текущий пароль';
    }
    if (passwordForm.newPassword.length < 6) {
      newErrors.newPassword = 'Пароль должен содержать минимум 6 символов';
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      newErrors.confirmPassword = 'Пароли не совпадают';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onUpdatePassword(passwordForm.oldPassword, passwordForm.newPassword);
    setIsEditingPassword(false);
    setPasswordForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
    setSuccessMessage('Пароль успешно изменен');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div>
        <h2 className="text-xl md:text-2xl text-gray-900 mb-1 md:mb-2">Мой профиль</h2>
        <p className="text-sm md:text-base text-gray-600">Управление личной информацией и настройками</p>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
            <Save className="w-4 h-4 text-green-600" />
          </div>
          <p className="text-sm text-green-900">{successMessage}</p>
        </div>
      )}

      {/* Profile Information */}
      <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-md">
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <h3 className="text-base md:text-lg text-gray-900">Личная информация</h3>
          {!isEditingProfile ? (
            <button
              onClick={() => setIsEditingProfile(true)}
              className="flex items-center gap-2 px-3 md:px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              <span className="hidden sm:inline">Редактировать</span>
            </button>
          ) : (
            <button
              onClick={() => {
                setIsEditingProfile(false);
                setProfileForm(userData);
                setErrors({});
              }}
              className="flex items-center gap-2 px-3 md:px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
              <span className="hidden sm:inline">Отмена</span>
            </button>
          )}
        </div>

        {isEditingProfile ? (
          <form onSubmit={handleProfileSubmit} className="space-y-4">
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <User className="w-4 h-4" />
                Ф.И.О.
              </label>
              <input
                type="text"
                value={profileForm.fullName}
                onChange={(e) => {
                  setProfileForm({ ...profileForm, fullName: e.target.value });
                  setErrors({ ...errors, fullName: '' });
                }}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.fullName ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <Briefcase className="w-4 h-4" />
                Должность
              </label>
              <input
                type="text"
                value={profileForm.position}
                onChange={(e) => {
                  setProfileForm({ ...profileForm, position: e.target.value });
                  setErrors({ ...errors, position: '' });
                }}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.position ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.position && <p className="text-xs text-red-500 mt-1">{errors.position}</p>}
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <Briefcase className="w-4 h-4" />
                Отдел
              </label>
              <input
                type="text"
                value={profileForm.department}
                onChange={(e) => {
                  setProfileForm({ ...profileForm, department: e.target.value });
                  setErrors({ ...errors, department: '' });
                }}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.department ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.department && <p className="text-xs text-red-500 mt-1">{errors.department}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                  <Phone className="w-4 h-4" />
                  Телефон
                </label>
                <input
                  type="tel"
                  value={profileForm.phone}
                  onChange={(e) => {
                    setProfileForm({ ...profileForm, phone: e.target.value });
                    setErrors({ ...errors, phone: '' });
                  }}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                  <MapPin className="w-4 h-4" />
                  Кабинет
                </label>
                <input
                  type="text"
                  value={profileForm.office}
                  onChange={(e) => {
                    setProfileForm({ ...profileForm, office: e.target.value });
                    setErrors({ ...errors, office: '' });
                  }}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.office ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.office && <p className="text-xs text-red-500 mt-1">{errors.office}</p>}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              Сохранить изменения
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <Mail className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 mb-1">Email</p>
                <p className="text-sm text-gray-900 break-words">{userData.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <User className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 mb-1">Ф.И.О.</p>
                <p className="text-sm text-gray-900">{userData.fullName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <Briefcase className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 mb-1">Должность</p>
                <p className="text-sm text-gray-900">{userData.position}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <Briefcase className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 mb-1">Отдел</p>
                <p className="text-sm text-gray-900">{userData.department}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <Phone className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 mb-1">Телефон</p>
                  <p className="text-sm text-gray-900">{userData.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <MapPin className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 mb-1">Кабинет</p>
                  <p className="text-sm text-gray-900">{userData.office}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Password Change */}
      <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-md">
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <h3 className="text-base md:text-lg text-gray-900">Безопасность</h3>
          {!isEditingPassword && (
            <button
              onClick={() => setIsEditingPassword(true)}
              className="flex items-center gap-2 px-3 md:px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <Lock className="w-4 h-4" />
              <span className="hidden sm:inline">Изменить пароль</span>
            </button>
          )}
        </div>

        {isEditingPassword ? (
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <Lock className="w-4 h-4" />
                Текущий пароль
              </label>
              <input
                type="password"
                value={passwordForm.oldPassword}
                onChange={(e) => {
                  setPasswordForm({ ...passwordForm, oldPassword: e.target.value });
                  setErrors({ ...errors, oldPassword: '' });
                }}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.oldPassword ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.oldPassword && <p className="text-xs text-red-500 mt-1">{errors.oldPassword}</p>}
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <Lock className="w-4 h-4" />
                Новый пароль
              </label>
              <input
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) => {
                  setPasswordForm({ ...passwordForm, newPassword: e.target.value });
                  setErrors({ ...errors, newPassword: '' });
                }}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.newPassword ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.newPassword && <p className="text-xs text-red-500 mt-1">{errors.newPassword}</p>}
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <Lock className="w-4 h-4" />
                Подтвердите новый пароль
              </label>
              <input
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) => {
                  setPasswordForm({ ...passwordForm, confirmPassword: e.target.value });
                  setErrors({ ...errors, confirmPassword: '' });
                }}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword}</p>}
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                Сохранить пароль
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsEditingPassword(false);
                  setPasswordForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
                  setErrors({});
                }}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Отмена
              </button>
            </div>
          </form>
        ) : (
          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <Lock className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-gray-500 mb-1">Пароль</p>
              <p className="text-sm text-gray-900">••••••••</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}