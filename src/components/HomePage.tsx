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
  
  // Проверка суперадминов (CEO и IT)
  const isSuperAdmin = userEmail === 'ceo@spectrum.edu.kz' || userEmail === 'it@spectrum.edu.kz';
  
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

      {/* SuperAdmin Statistics Button */}
      {isSuperAdmin && onViewStatistics && (
        <button
          onClick={onViewStatistics}
          className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 active:scale-[0.98] rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-xl transition-all text-white"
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

      {/* Announcements */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-md border border-purple-100">
        <div className="flex items-start gap-2 md:gap-3">
          <AlertCircle className="w-5 h-5 md:w-6 md:h-6 text-purple-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-base md:text-lg text-gray-900 mb-2">Объявление</h3>
            <p className="text-xs md:text-sm text-gray-700">
              С 15 декабря будет обновлена система электронного документооборота. 
              Все сотрудники должны пройти краткое обучение по новым функциям.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}