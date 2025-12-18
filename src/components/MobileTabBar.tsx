import React from 'react';
import { Home, FileText, Bell, User, BarChart2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface MobileTabBarProps {
  currentPage: 'home' | 'my-requests' | 'notifications' | 'profile' | 'dashboard' | 'analytics' | 'admin';
  onNavigate: (page: 'home' | 'my-requests' | 'notifications' | 'profile') => void;
  unreadCount?: number;
  isSuperAdmin?: boolean;
}

export default function MobileTabBar({ currentPage, onNavigate, unreadCount = 0, isSuperAdmin = false }: MobileTabBarProps) {
  const { t } = useLanguage();

  const tabs = [
    {
      id: 'home' as const,
      icon: Home,
      label: t('home'),
      badge: undefined
    },
    {
      id: 'my-requests' as const,
      icon: FileText,
      label: t('requests'),
      badge: undefined
    },
    {
      id: 'notifications' as const,
      icon: Bell,
      label: t('notifications'),
      badge: unreadCount > 0 ? unreadCount : undefined
    },
    {
      id: 'profile' as const,
      icon: User,
      label: t('profile'),
      badge: undefined
    }
  ];

  // Добавляем вкладку статистики для суперадминов
  if (isSuperAdmin) {
    tabs.splice(2, 0, {
      id: 'dashboard' as any,
      icon: BarChart2,
      label: t('statistics'),
      badge: undefined
    });
  }

  const isActive = (tabId: string) => {
    if (tabId === 'home') return currentPage === 'home' || currentPage === 'new';
    if (tabId === 'dashboard') return currentPage === 'dashboard' || currentPage === 'analytics' || currentPage === 'admin';
    return currentPage === tabId;
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 safe-area-bottom">
      <div className="flex justify-around items-center h-16 px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = isActive(tab.id);
          
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id as any)}
              className={`flex flex-col items-center justify-center flex-1 h-full relative transition-colors ${
                active ? 'text-[#1877F2]' : 'text-gray-500'
              }`}
            >
              <div className="relative">
                <Icon className={`w-6 h-6 ${active ? 'stroke-[2.5]' : 'stroke-[2]'}`} />
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full min-w-[16px] h-4 flex items-center justify-center px-1">
                    {tab.badge > 99 ? '99+' : tab.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] mt-1 ${active ? 'font-semibold' : ''}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
