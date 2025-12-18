import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

interface UserData {
  fullName: string;
  position: string;
  phone: string;
  office: string;
  email: string;
}

interface RoomRequestFormProps {
  userData: UserData | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export default function RoomRequestForm({ userData, onSubmit, onCancel }: RoomRequestFormProps) {
  const [formData, setFormData] = useState({
    purpose: '',
    roomNumber: '',
    dateFrom: '',
    timeFrom: '',
    dateTo: '',
    timeTo: '',
    additionalInfo: ''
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
          <h2 className="text-2xl text-gray-900">Запросить кабинет</h2>
          <p className="text-sm text-gray-500">Бронирование помещения в школе</p>
        </div>
      </div>

      {/* Auto-filled Information */}
      <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6">
        <h3 className="text-sm text-purple-900 mb-4">Информация об инициаторе</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-purple-700 mb-1">ФИО</p>
            <p className="text-sm text-purple-900">{userData?.fullName || 'Иванов Иван Иванович'}</p>
          </div>
          <div>
            <p className="text-xs text-purple-700 mb-1">Должность</p>
            <p className="text-sm text-purple-900">{userData?.position || 'Учитель математики'}</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-md space-y-6">
        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Цель бронирования <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.purpose}
            onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            placeholder="Например: урок, собрание, мероприятие"
            required
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Номер кабинета <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.roomNumber}
            onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            placeholder="Например: 205, Актовый зал"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Дата начала <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={formData.dateFrom}
              onChange={(e) => setFormData({ ...formData, dateFrom: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              required
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Время начала <span className="text-red-500">*</span>
            </label>
            <input
              type="time"
              value={formData.timeFrom}
              onChange={(e) => setFormData({ ...formData, timeFrom: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Дата окончания <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={formData.dateTo}
              onChange={(e) => setFormData({ ...formData, dateTo: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              required
              min={formData.dateFrom || new Date().toISOString().split('T')[0]}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Время окончания <span className="text-red-500">*</span>
            </label>
            <input
              type="time"
              value={formData.timeTo}
              onChange={(e) => setFormData({ ...formData, timeTo: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Дополнительная информация
          </label>
          <textarea
            value={formData.additionalInfo}
            onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            rows={3}
            placeholder="Необходимое оборудование, особые требования..."
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition-colors shadow-md"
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