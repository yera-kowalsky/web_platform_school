import React from 'react';
import { Home, PlusCircle, FileText } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface NavigationProps {
  currentPage: 'home' | 'new' | 'my-requests' | 'profile' | 'admin' | 'dashboard' | 'analytics';
  onNavigate: (page: 'home' | 'new' | 'my-requests' | 'profile' | 'admin' | 'dashboard' | 'analytics') => void;
  notifications: number;
  userEmail?: string;
}

export default function Navigation({ currentPage, onNavigate, notifications, userEmail }: NavigationProps) {
  const { t } = useLanguage();
  
  const navItems = [
    { id: 'home' as const, label: t('nav.home'), icon: Home },
    { id: 'new' as const, label: t('nav.new'), icon: PlusCircle },
    { id: 'my-requests' as const, label: t('nav.myRequests'), icon: FileText }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                  isActive ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="relative">
                  <Icon className={`w-6 h-6 ${isActive ? 'scale-110' : ''} transition-transform`} />
                  {item.id === 'my-requests' && notifications > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {notifications > 9 ? '9+' : notifications}
                    </span>
                  )}
                </div>
                <span className={`text-xs mt-1 ${isActive ? 'font-medium' : ''}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}