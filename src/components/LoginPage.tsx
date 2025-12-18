import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (username: string, password: string) => void;
  onForgotPassword: () => void;
  onRegister: () => void;
  error?: string;
}

export default function LoginPage({ onLogin, onForgotPassword, onRegister, error }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(username, password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-400 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-white text-3xl">S</span>
          </div>
          <h1 className="text-2xl text-gray-900 mb-2">Spectrum International School</h1>
          <p className="text-gray-600">Система электронного документооборота</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-xl text-gray-900 mb-6 text-center">Вход в систему</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600 text-center">{error}</p>
              </div>
            )}
            
            <div>
              <label className="block text-sm text-gray-700 mb-2">Логин (Email)</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="example@spectrum.edu.kz"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">Пароль</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Введите пароль"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md"
            >
              Войти
            </button>
          </form>

          <div className="mt-6 text-center space-y-3">
            <a 
              href="#" 
              className="block text-sm text-blue-600 hover:text-blue-700" 
              onClick={(e) => {
                e.preventDefault();
                onForgotPassword();
              }}
            >
              Забыли пароль?
            </a>
            <div className="border-t border-gray-200 pt-3">
              <p className="text-sm text-gray-600 mb-2">Нет аккаунта?</p>
              <button
                onClick={onRegister}
                className="w-full py-3 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Зарегистрироваться
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-gray-600 mt-6">
          Для получения доступа обратитесь к администратору
        </p>
        
        {/* Test Accounts Info */}
        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-xs text-blue-900 mb-2">💡 Доступные тестовые аккаунты:</p>
          <div className="space-y-1 text-xs text-blue-800">
            <p>• lawyer@spectrum.edu.kz (Юрист)</p>
            <p>• ceo@spectrum.edu.kz (Директор)</p>
            <p>• m.alpisova@spectrum.edu.kz (Зам. директор)</p>
            <p>• hr.int@spectrum.edu.kz (HR)</p>
            <p>• r.kunadilova@spectrum.edu.kz (Завхоз)</p>
            <p>• maintenance_officer@spectrum.edu.kz (Снабженец)</p>
            <p className="mt-2 font-medium">Пароль для всех: AAaa1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}