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
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-400 rounded-xl md:rounded-2xl p-4 md:p-6 text-white shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <Settings className="w-6 h-6 md:w-8 md:h-8" />
          <h2 className="text-xl md:text-2xl">Панель суперадмина</h2>
        </div>
        <p className="text-sm md:text-base text-purple-50">
          Управление пользователями и настройка системы
        </p>
      </div>

      {/* Tabs */}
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

        {/* Tab Content */}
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
