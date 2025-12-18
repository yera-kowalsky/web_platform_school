import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

interface UserData {
  fullName: string;
  position: string;
  phone: string;
  office: string;
  email: string;
}

interface AdvanceFormProps {
  userData: UserData | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export default function AdvanceForm({ userData, onSubmit, onCancel }: AdvanceFormProps) {
  const [formData, setFormData] = useState({
    percentage: ''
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
          <h2 className="text-2xl text-gray-900">Заявка на аванс</h2>
          <p className="text-sm text-gray-500">Бухгалтерия</p>
        </div>
      </div>

      {/* Auto-filled Information */}
      <div className="bg-cyan-50 border border-cyan-200 rounded-2xl p-6">
        <h3 className="text-sm text-cyan-900 mb-4">Информация об инициаторе</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-cyan-700 mb-1">ФИО</p>
            <p className="text-sm text-cyan-900">{userData?.fullName || 'Иванов Иван Иванович'}</p>
          </div>
          <div>
            <p className="text-xs text-cyan-700 mb-1">Должность</p>
            <p className="text-sm text-cyan-900">{userData?.position || 'Учитель математики'}</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-md space-y-6">
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="text-sm text-gray-700">
            Прошу предоставить аванс в размере{' '}
            <span className="text-gray-900">
              {formData.percentage || '___'}%
            </span>{' '}
            от заработной платы
          </p>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Размер аванса <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.percentage}
            onChange={(e) => setFormData({ ...formData, percentage: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            required
          >
            <option value="">Выберите размер</option>
            <option value="20">20%</option>
            <option value="30">30%</option>
            <option value="40">40%</option>
            <option value="50">50%</option>
          </select>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <strong>Обратите внимание:</strong> Аванс будет вычтен из вашей заработной платы в следующем расчетном периоде.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-cyan-600 text-white py-3 rounded-lg hover:bg-cyan-700 transition-colors shadow-md"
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