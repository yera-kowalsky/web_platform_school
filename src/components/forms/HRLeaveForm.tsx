import React, { useState } from 'react';
import { ArrowLeft, Upload } from 'lucide-react';

interface UserData {
  fullName: string;
  position: string;
  phone: string;
  office: string;
  email: string;
}

interface HRLeaveFormProps {
  userData: UserData | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export default function HRLeaveForm({ userData, onSubmit, onCancel }: HRLeaveFormProps) {
  const [formData, setFormData] = useState({
    leaveType: '',
    socialLeaveType: '',
    startDate: '',
    endDate: '',
    reason: '',
    fileName: ''
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, fileName: file.name });
    }
  };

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
          <h2 className="text-2xl text-gray-900">Заявка на отпуск</h2>
          <p className="text-sm text-gray-500">HR - Отдел кадров</p>
        </div>
      </div>

      {/* Auto-filled Information */}
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
        <h3 className="text-sm text-green-900 mb-4">Информация об инициаторе</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-green-700 mb-1">ФИО</p>
            <p className="text-sm text-green-900">{userData?.fullName || 'Иванов Иван Иванович'}</p>
          </div>
          <div>
            <p className="text-xs text-green-700 mb-1">Должность</p>
            <p className="text-sm text-green-900">{userData?.position || 'Учитель математики'}</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-md space-y-6">
        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Тип отпуска <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.leaveType}
            onChange={(e) => setFormData({ ...formData, leaveType: e.target.value, socialLeaveType: '' })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          >
            <option value="">Выберите тип отпуска</option>
            <option value="paid">Оплачиваемый трудовой отпуск</option>
            <option value="social">Социальный отпуск</option>
          </select>
        </div>

        {formData.leaveType === 'social' && (
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Тип социального отпуска <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.socialLeaveType}
              onChange={(e) => setFormData({ ...formData, socialLeaveType: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            >
              <option value="">Выберите тип</option>
              <option value="unpaid">Неоплачиваемый</option>
              <option value="childcare">По уходу за ребенком</option>
              <option value="study">Учебный отпуск</option>
              <option value="family">По семейным обстоятельствам</option>
            </select>
          </div>
        )}

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
          <p className="text-sm text-gray-700">
            Прошу предоставить {formData.leaveType === 'paid' ? 'трудовой' : 'социальный'} отпуск с{' '}
            <span className="text-gray-900">
              {formData.startDate ? new Date(formData.startDate).toLocaleDateString('ru-RU') : '___'}
            </span>{' '}
            по{' '}
            <span className="text-gray-900">
              {formData.endDate ? new Date(formData.endDate).toLocaleDateString('ru-RU') : '___'}
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Дата начала <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Дата окончания <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
              min={formData.startDate || new Date().toISOString().split('T')[0]}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Причина отпуска (опционально)
          </label>
          <textarea
            value={formData.reason}
            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
            rows={3}
            placeholder="Укажите причину, если необходимо..."
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Прикрепить файл (опционально)
          </label>
          <div className="relative">
            <input
              type="file"
              onChange={handleFileChange}
              className="hidden"
              id="file-upload"
              accept=".pdf,.doc,.docx,.jpg,.png"
            />
            <label
              htmlFor="file-upload"
              className="flex items-center gap-3 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors cursor-pointer"
            >
              <Upload className="w-5 h-5 text-gray-400" />
              <span className="text-sm text-gray-600">
                {formData.fileName || 'Загрузить подтверждающий документ'}
              </span>
            </label>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors shadow-md"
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