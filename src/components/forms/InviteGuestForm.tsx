import React, { useState } from 'react';
import { X } from 'lucide-react';

interface UserData {
  fullName: string;
  position: string;
  phone: string;
  office: string;
  email: string;
}

interface InviteGuestFormProps {
  userData: UserData | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export default function InviteGuestForm({ userData, onSubmit, onCancel }: InviteGuestFormProps) {
  const [formData, setFormData] = useState({
    visitDate: '',
    purpose: '',
    additionalInfo: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 md:gap-4">
        <button onClick={onCancel} className="p-2 hover:bg-gray-100 rounded-lg transition-colors active:scale-95">
          <X className="w-5 h-5 md:w-6 md:h-6 text-gray-600" />
        </button>
        <div>
          <h2 className="text-lg md:text-2xl text-gray-900">Пригласить гостя</h2>
          <p className="text-xs md:text-sm text-gray-500">Заявка для пропуска гостей через охрану</p>
        </div>
      </div>

      {/* Auto-filled Information */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl md:rounded-2xl p-4 md:p-6">
        <h3 className="text-sm text-blue-900 mb-3 md:mb-4">Информация об инициаторе</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          <div>
            <p className="text-xs text-blue-700 mb-1">ФИО</p>
            <p className="text-sm text-blue-900">{userData?.fullName || 'Иванов Иван Иванович'}</p>
          </div>
          <div>
            <p className="text-xs text-blue-700 mb-1">Должность</p>
            <p className="text-sm text-blue-900">{userData?.position || 'Учитель математики'}</p>
          </div>
          <div>
            <p className="text-xs text-blue-700 mb-1">Подразделение</p>
            <p className="text-sm text-blue-900">{userData?.office || 'Средняя школа'}</p>
          </div>
          <div>
            <p className="text-xs text-blue-700 mb-1">Телефон</p>
            <p className="text-sm text-blue-900">{userData?.phone || '+7 (777) 123-45-67'}</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-md space-y-4 md:space-y-6">
        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Дата визита <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={formData.visitDate}
            onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
            className="w-full px-4 py-3 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
            required
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Цель визита <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.purpose}
            onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
            className="w-full px-4 py-3 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
            placeholder="Например: деловая встреча, родительское собрание"
            required
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Дополнительная информация
          </label>
          <textarea
            value={formData.additionalInfo}
            onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows={4}
            placeholder="ФИО гостя, организация, особые примечания..."
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md"
          >
            Отправить заявку
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Отмена
          </button>
        </div>
      </form>
    </div>
  );
}