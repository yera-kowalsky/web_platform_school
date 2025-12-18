import React, { useState } from 'react';
import { Bell, X, ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import UserMenu from './UserMenu';

interface Notification {
  id: number;
  type: 'approved' | 'pending' | 'completed' | 'rejected';
  title: string;
  description: string;
  time: string;
  requestId?: string;
  read: boolean;
}

interface HeaderProps {
  notifications: Notification[];
  onNotificationClick: (notification: Notification) => void;
  onLogoClick: () => void;
  onMarkAsRead: (id: number) => void;
  onLogout: () => void;
  userName: string;
  userPosition: string;
  userEmail: string;
  onViewDashboard?: () => void;
  onViewAnalytics?: () => void;
  onViewProfile?: () => void;
  onViewMyRequests?: () => void;
  onViewAdmin?: () => void;
}

export default function Header({ notifications, onNotificationClick, onLogoClick, onMarkAsRead, onLogout, userName, userPosition, userEmail, onViewDashboard, onViewAnalytics, onViewProfile, onViewMyRequests, onViewAdmin }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { t } = useLanguage();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="px-3 md:px-4 py-2 md:py-4">
          <div className="flex items-center justify-between">
            {/* Logo and School Name - Clickable */}
            <button 
              onClick={onLogoClick}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className="w-9 h-9 md:w-12 md:h-12 bg-gradient-to-br from-blue-600 to-blue-400 rounded-full flex items-center justify-center shadow-md flex-shrink-0">
                <span className="text-white text-lg md:text-2xl">S</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-base md:text-xl text-gray-900">Spectrum</h1>
                <p className="text-xs text-gray-500 hidden md:block">{t('documentManagement')}</p>
              </div>
            </button>

            {/* Right Section: User Avatar and Notification */}
            <div className="flex items-center gap-2 md:gap-3">
              {/* Notification Bell */}
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Bell className="w-5 h-5 md:w-6 md:h-6 text-gray-700" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {/* User Avatar Button */}
              <div className="relative">
                <button 
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 p-1 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <div className="w-9 h-9 md:w-10 md:h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold shadow-md">
                    {userName.charAt(0)}
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-600 hidden md:block" />
                </button>

                {/* User Menu Dropdown */}
                {showUserMenu && (
                  <UserMenu 
                    userName={userName} 
                    userPosition={userPosition}
                    userEmail={userEmail}
                    onLogout={onLogout}
                    onClose={() => setShowUserMenu(false)}
                    onViewDashboard={onViewDashboard}
                    onViewAnalytics={onViewAnalytics}
                    onViewProfile={onViewProfile}
                    onViewMyRequests={onViewMyRequests}
                    onViewAdmin={onViewAdmin}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Notification Panel */}
      {showNotifications && (
        <>
          {/* Backdrop - removed to prevent black screen */}
          
          {/* Panel */}
          <div className="fixed top-0 right-0 w-full md:w-96 h-full bg-white shadow-2xl z-50 animate-slide-in">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <div>
                  <h3 className="text-lg text-gray-900">Уведомления</h3>
                  {unreadCount > 0 && (
                    <p className="text-xs text-gray-500">{unreadCount} непрочитанных</p>
                  )}
                </div>
                <button 
                  onClick={() => setShowNotifications(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Notifications List */}
              <div className="flex-1 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full p-6">
                    <Bell className="w-16 h-16 text-gray-300 mb-4" />
                    <p className="text-gray-500 text-center">Нет уведомлений</p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-100">
                    {notifications.map((notification) => (
                      <button
                        key={notification.id}
                        onClick={() => {
                          onNotificationClick(notification);
                          onMarkAsRead(notification.id);
                          setShowNotifications(false);
                        }}
                        className={`w-full p-4 hover:bg-gray-50 transition-colors text-left ${
                          !notification.read ? 'bg-blue-50' : ''
                        }`}
                      >
                        <div className="flex gap-3">
                          <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                            notification.type === 'approved' ? 'bg-green-500' :
                            notification.type === 'rejected' ? 'bg-red-500' :
                            notification.type === 'completed' ? 'bg-blue-500' :
                            'bg-yellow-500'
                          }`} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-900 mb-1">{notification.title}</p>
                            <p className="text-xs text-gray-600 mb-2">{notification.description}</p>
                            <p className="text-xs text-gray-400">{notification.time}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}