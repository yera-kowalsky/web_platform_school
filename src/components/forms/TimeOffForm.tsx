import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

interface UserData {
  fullName: string;
  position: string;
  phone: string;
  office: string;
  email: string;
}

interface TimeOffFormProps {
  userData: UserData | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export default function TimeOffForm({ userData, onSubmit, onCancel }: TimeOffFormProps) {
  const [formData, setFormData] = useState({
    date: '',
    timeFrom: '',
    timeTo: '',
    reason: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={onCancel} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <div>
          <h2 className="text-2xl text-gray-900">Заявление на отгул</h2>
          <p className="text-sm text-gray-500">Краткосрочное отсутствие на работе</p>
        </div>
      </div>

      {/* Auto-filled Information */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
        <h3 className="text-sm text-yellow-900 mb-4">Информация об инициаторе</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-yellow-700 mb-1">ФИО</p>
            <p className="text-sm text-yellow-900">{userData?.fullName || 'Иванов Иван Иванович'}</p>
          </div>
          <div>
            <p className="text-xs text-yellow-700 mb-1">Должность</p>
            <p className="text-sm text-yellow-900">{userData?.position || 'Учитель математики'}</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-md space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            Заявка на отсутствие на рабочем месте в течение определенного времени.
            Требуется согласование с непосредственным руководителем.
          </p>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Дата отсутствия <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
            required
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Время с <span className="text-red-500">*</span>
            </label>
            <input
              type="time"
              value={formData.timeFrom}
              onChange={(e) => setFormData({ ...formData, timeFrom: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Время до <span className="text-red-500">*</span>
            </label>
            <input
              type="time"
              value={formData.timeTo}
              onChange={(e) => setFormData({ ...formData, timeTo: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Причина <span className="text-red-500">*</span>
          </label>
          <textarea
            value={formData.reason}
            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none"
            rows={4}
            placeholder="Укажите причину отсутствия..."
            required
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-yellow-600 text-white py-3 rounded-lg hover:bg-yellow-700 transition-colors shadow-md"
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