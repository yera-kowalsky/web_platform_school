import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

interface UserData {
  fullName: string;
  position: string;
  phone: string;
  office: string;
  email: string;
}

interface MaintenanceFormProps {
  userData: UserData | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export default function MaintenanceForm({ userData, onSubmit, onCancel }: MaintenanceFormProps) {
  const [formData, setFormData] = useState({
    serviceType: '',
    customService: '',
    location: '',
    date: '',
    time: '',
    description: ''
  });

  const serviceTypes = [
    'Питьевая вода',
    'Электрик',
    'Сантехник',
    'Ремонт',
    'Перевозка мебели',
    'Уборка',
    'Другое'
  ];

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
          <h2 className="text-2xl text-gray-900">АХО - Заявка</h2>
          <p className="text-sm text-gray-500">Административно-хозяйственные услуги</p>
        </div>
      </div>

      {/* Auto-filled Information */}
      <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6">
        <h3 className="text-sm text-orange-900 mb-4">Информация об инициаторе</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-orange-700 mb-1">ФИО</p>
            <p className="text-sm text-orange-900">{userData?.fullName || 'Иванов Иван Иванович'}</p>
          </div>
          <div>
            <p className="text-xs text-orange-700 mb-1">Подразделение</p>
            <p className="text-sm text-orange-900">{userData?.position || 'Средняя школа'}</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-md space-y-6">
        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Вид услуги <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.serviceType}
            onChange={(e) => setFormData({ ...formData, serviceType: e.target.value, customService: '' })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            required
          >
            <option value="">Выберите услугу</option>
            {serviceTypes.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        {formData.serviceType === 'Другое' && (
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Название услуги <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.customService}
              onChange={(e) => setFormData({ ...formData, customService: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Укажите вид услуги"
              required
            />
          </div>
        )}

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Кабинет / Место <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            placeholder="Например: Кабинет 205, Коридор 2 этаж"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Дата <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              required
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Время
            </label>
            <input
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Описание проблемы / Дополнительная информация <span className="text-red-500">*</span>
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
            rows={4}
            placeholder="Подробно опишите проблему или требуемую услугу..."
            required
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 transition-colors shadow-md"
          >
            Отправить заявку
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Отме��а
          </button>
        </div>
      </form>
    </div>
  );
}