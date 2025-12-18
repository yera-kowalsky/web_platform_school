import React, { useState, useRef, useEffect } from 'react';
import { Globe, LogOut, ChevronDown, Check, BarChart3, TrendingUp, User, FileText, Settings } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface UserMenuProps {
  userName: string;
  userPosition: string;
  onLogout: () => void;
  onClose: () => void;
  userEmail: string;
  onViewDashboard?: () => void;
  onViewAnalytics?: () => void;
  onViewProfile?: () => void;
  onViewMyRequests?: () => void;
  onViewAdmin?: () => void;
}

const languages = [
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'kk', name: 'Қазақша', flag: '🇰🇿' }
];

export default function UserMenu({ userName, userPosition, onLogout, onClose, userEmail, onViewDashboard, onViewAnalytics, onViewProfile, onViewMyRequests, onViewAdmin }: UserMenuProps) {
  const { t, language, setLanguage } = useLanguage();
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Проверка на суперадминов (CEO и IT)
  const isSuperAdmin = userEmail === 'ceo@spectrum.edu.kz' || userEmail === 'it@spectrum.edu.kz';

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    // Используем небольшую задержку перед добавлением слушателя
    const timeoutId = setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside);
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  const currentLanguage = languages.find(lang => lang.code === language) || languages[0];

  const handleLanguageChange = (langCode: string) => {
    setLanguage(langCode as 'ru' | 'en' | 'kk');
    setIsLanguageOpen(false);
  };

  return (
    <div
      ref={menuRef}
      className="absolute right-0 top-14 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-slideDown"
      style={{
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
      }}
    >
      {/* User Info */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
            {userName.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">{userName}</p>
            <p className="text-xs text-gray-500 truncate">{userPosition}</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="py-2">
        {/* Language Selector */}
        <div className="relative">
          <button
            onClick={() => setIsLanguageOpen(!isLanguageOpen)}
            className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
          >
            <Globe className="w-4 h-4 text-gray-600" />
            <span className="text-sm text-gray-700 font-medium">{currentLanguage.flag} {currentLanguage.name}</span>
            <ChevronDown className="w-4 h-4 text-gray-600" />
          </button>
          {isLanguageOpen && (
            <div className="absolute right-0 top-full w-full bg-white rounded-b-2xl shadow-2xl border border-gray-100 overflow-hidden z-50">
              {languages.map(lang => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
                >
                  {lang.code === language && <Check className="w-4 h-4 text-green-600" />}
                  <span className="text-sm text-gray-700 font-medium">{lang.flag} {lang.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* CEO Dashboard */}
        {isSuperAdmin && onViewDashboard && (
          <button
            onClick={() => {
              onViewDashboard();
              onClose();
            }}
            className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-purple-50 transition-colors text-left"
          >
            <BarChart3 className="w-4 h-4 text-purple-600" />
            <span className="text-sm text-purple-700 font-medium">Статистика</span>
          </button>
        )}

        {/* Admin Panel - Route Editor */}
        {isSuperAdmin && onViewAdmin && (
          <button
            onClick={() => {
              onViewAdmin();
              onClose();
            }}
            className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-orange-50 transition-colors text-left"
          >
            <Settings className="w-4 h-4 text-orange-600" />
            <span className="text-sm text-orange-700 font-medium">Админ-панель</span>
          </button>
        )}

        {/* Analytics */}
        {isSuperAdmin && onViewAnalytics && (
          <button
            onClick={() => {
              onViewAnalytics();
              onClose();
            }}
            className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-purple-50 transition-colors text-left"
          >
            <TrendingUp className="w-4 h-4 text-purple-600" />
            <span className="text-sm text-purple-700 font-medium">Аналитика</span>
          </button>
        )}

        {/* Profile */}
        {onViewProfile && (
          <button
            onClick={() => {
              onViewProfile();
              onClose();
            }}
            className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
          >
            <User className="w-4 h-4 text-gray-600" />
            <span className="text-sm text-gray-700 font-medium">Профиль</span>
          </button>
        )}

        {/* My Requests */}
        {onViewMyRequests && (
          <button
            onClick={() => {
              onViewMyRequests();
              onClose();
            }}
            className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
          >
            <FileText className="w-4 h-4 text-gray-600" />
            <span className="text-sm text-gray-700 font-medium">Мои заявки</span>
          </button>
        )}
      </div>

      {/* Logout */}
      <div className="border-t border-gray-100 p-2">
        <button
          onClick={() => {
            onLogout();
            onClose();
          }}
          className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-red-50 rounded-xl transition-colors text-left group"
        >
          <LogOut className="w-4 h-4 text-red-600" />
          <span className="text-sm text-red-600 font-medium">Выйти</span>
        </button>
      </div>
    </div>
  );
}