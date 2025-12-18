import React, { useState } from 'react';
import { ArrowLeft, Upload } from 'lucide-react';

interface UserData {
  fullName: string;
  position: string;
  phone: string;
  office: string;
  email: string;
}

interface ContractFormProps {
  userData: UserData | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export default function ContractForm({ userData, onSubmit, onCancel }: ContractFormProps) {
  const [formData, setFormData] = useState({
    executorName: '',
    serviceType: '',
    startDate: '',
    endDate: '',
    monthlyPayment: '',
    idFileName: '',
    ibanFileName: ''
  });

  const handleFileChange = (field: 'idFileName' | 'ibanFileName', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, [field]: file.name });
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
          <h2 className="text-2xl text-gray-900">Договор ГПХ</h2>
          <p className="text-sm text-gray-500">Привлечение внешнего специалиста</p>
        </div>
      </div>

      {/* Auto-filled Information */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
        <h3 className="text-sm text-red-900 mb-4">Информация об инициаторе</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-red-700 mb-1">ФИО</p>
            <p className="text-sm text-red-900">{userData?.fullName || 'Иванов Иван Иванович'}</p>
          </div>
          <div>
            <p className="text-xs text-red-700 mb-1">Подразделение</p>
            <p className="text-sm text-red-900">{userData?.office || 'Средняя школа'}</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-md space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            Заполните информацию о внешнем специалисте, который будет привлечен по гражданско-правовому договору
          </p>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            ФИО исполнителя <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.executorName}
            onChange={(e) => setFormData({ ...formData, executorName: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            placeholder="Полное имя специалиста"
            required
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Вид услуги / работы <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.serviceType}
            onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            placeholder="Например: тренер по футболу, консультант, преподаватель"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              Период услуг с <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              required
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              по <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              required
              min={formData.startDate || new Date().toISOString().split('T')[0]}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Ежемесячная выплата на руки (₸) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={formData.monthlyPayment}
            onChange={(e) => setFormData({ ...formData, monthlyPayment: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            placeholder="0"
            min="0"
            step="0.01"
            required
          />
        </div>

        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-sm text-gray-900 mb-4">Документы исполнителя</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">
                Скан удостоверения личности <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="file"
                  onChange={(e) => handleFileChange('idFileName', e)}
                  className="hidden"
                  id="id-upload"
                  accept=".pdf,.jpg,.png"
                  required
                />
                <label
                  htmlFor="id-upload"
                  className="flex items-center gap-3 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <Upload className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    {formData.idFileName || 'Загрузить удостоверение личности'}
                  </span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">
                IBAN (банковский счет) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="file"
                  onChange={(e) => handleFileChange('ibanFileName', e)}
                  className="hidden"
                  id="iban-upload"
                  accept=".pdf,.jpg,.png"
                  required
                />
                <label
                  htmlFor="iban-upload"
                  className="flex items-center gap-3 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <Upload className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    {formData.ibanFileName || 'Загрузить информацию об IBAN'}
                  </span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors shadow-md"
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