import React, { useState } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const languages = [
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'kk', name: 'Қазақша', flag: '🇰🇿' }
];

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const currentLanguage = languages.find(lang => lang.code === language) || languages[0];

  const handleLanguageChange = (langCode: string) => {
    setLanguage(langCode as 'ru' | 'en' | 'kz');
    setIsOpen(false);
  };

  return (
    <div className="bg-white rounded-xl md:rounded-2xl shadow-md p-4 md:p-6">
      <div className="flex items-center gap-3 mb-4">
        <Globe className="w-5 h-5 text-purple-600" />
        <h3 className="text-base md:text-lg font-semibold text-gray-900">
          Язык интерфейса
        </h3>
      </div>

      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors border-2 border-transparent hover:border-purple-200"
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">{currentLanguage.flag}</span>
            <span className="text-sm md:text-base font-medium text-gray-900">
              {currentLanguage.name}
            </span>
          </div>
          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-10 animate-slideIn">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`
                  w-full px-4 py-3 flex items-center gap-3 transition-colors text-left
                  ${language === lang.code 
                    ? 'bg-purple-50 text-purple-700' 
                    : 'hover:bg-gray-50 text-gray-900'
                  }
                `}
              >
                <span className="text-2xl">{lang.flag}</span>
                <span className="flex-1 text-sm md:text-base font-medium">{lang.name}</span>
                {language === lang.code && (
                  <Check className="w-4 h-4 text-purple-600" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="text-xs text-gray-500 mt-3">
        Выберите предпочитаемый язык для интерфейса
      </p>
    </div>
  );
}