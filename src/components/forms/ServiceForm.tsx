import React, { useState } from 'react';
import { ArrowLeft, Plus, Trash2, Upload } from 'lucide-react';

interface UserData {
  fullName: string;
  position: string;
  phone: string;
  office: string;
  email: string;
}

interface ServiceFormProps {
  userData: UserData | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

interface Service {
  name: string;
  description: string;
  monthlyPrice: string;
  months: string;
}

export default function ServiceForm({ userData, onSubmit, onCancel }: ServiceFormProps) {
  const [services, setServices] = useState<Service[]>([
    { name: '', description: '', monthlyPrice: '', months: '' }
  ]);
  const [fileName, setFileName] = useState('');

  const handleAddService = () => {
    setServices([...services, { name: '', description: '', monthlyPrice: '', months: '' }]);
  };

  const handleRemoveService = (index: number) => {
    if (services.length > 1) {
      setServices(services.filter((_, i) => i !== index));
    }
  };

  const handleServiceChange = (index: number, field: keyof Service, value: string) => {
    const newServices = [...services];
    newServices[index][field] = value;
    setServices(newServices);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const calculateTotal = () => {
    return services.reduce((total, service) => {
      const price = parseFloat(service.monthlyPrice) || 0;
      const months = parseFloat(service.months) || 0;
      return total + (price * months);
    }, 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ services, fileName, total: calculateTotal() });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={onCancel} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <div>
          <h2 className="text-2xl text-gray-900">Оказание услуг</h2>
          <p className="text-sm text-gray-500">Бухгалтерия - Оплата услуг</p>
        </div>
      </div>

      {/* Auto-filled Information */}
      <div className="bg-pink-50 border border-pink-200 rounded-2xl p-6">
        <h3 className="text-sm text-pink-900 mb-4">Информация об инициаторе</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-pink-700 mb-1">ФИО</p>
            <p className="text-sm text-pink-900">{userData?.fullName || 'Иванов Иван Иванович'}</p>
          </div>
          <div>
            <p className="text-xs text-pink-700 mb-1">Подразделение</p>
            <p className="text-sm text-pink-900">{userData?.office || 'Средняя школа'}</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-md space-y-6">
        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="block text-sm text-gray-700">
              Список услуг <span className="text-red-500">*</span>
            </label>
            <button
              type="button"
              onClick={handleAddService}
              className="flex items-center gap-2 px-3 py-2 text-sm text-pink-600 hover:bg-pink-50 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Добавить услугу
            </button>
          </div>

          <div className="space-y-4">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4 space-y-3 relative">
                {services.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveService(index)}
                    className="absolute top-2 right-2 p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="md:col-span-2">
                    <label className="block text-xs text-gray-600 mb-1">Наименование услуги</label>
                    <input
                      type="text"
                      value={service.name}
                      onChange={(e) => handleServiceChange(index, 'name', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent text-sm"
                      placeholder="Название услуги"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs text-gray-600 mb-1">Описание услуги</label>
                    <input
                      type="text"
                      value={service.description}
                      onChange={(e) => handleServiceChange(index, 'description', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent text-sm"
                      placeholder="Краткое описание или технические требования"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Стоимость за месяц (₸)</label>
                    <input
                      type="number"
                      value={service.monthlyPrice}
                      onChange={(e) => handleServiceChange(index, 'monthlyPrice', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent text-sm"
                      placeholder="0"
                      min="0"
                      step="0.01"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Количество месяцев</label>
                    <input
                      type="number"
                      value={service.months}
                      onChange={(e) => handleServiceChange(index, 'months', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent text-sm"
                      placeholder="0"
                      min="1"
                      required
                    />
                  </div>
                </div>

                {service.monthlyPrice && service.months && (
                  <div className="bg-white border border-gray-200 rounded p-2 text-right">
                    <span className="text-xs text-gray-600">Сумма: </span>
                    <span className="text-sm text-gray-900">
                      {(parseFloat(service.monthlyPrice) * parseFloat(service.months)).toLocaleString('ru-RU')} ₸
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Total */}
        {calculateTotal() > 0 && (
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Итого к оплате:</span>
              <span className="text-xl text-gray-900">
                {calculateTotal().toLocaleString('ru-RU')} ₸
              </span>
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Прикрепить документ
          </label>
          <p className="text-xs text-gray-500 mb-3">
            Договор или счет на оплату услуг
          </p>
          <div className="relative">
            <input
              type="file"
              onChange={handleFileChange}
              className="hidden"
              id="file-upload-service"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.png"
            />
            <label
              htmlFor="file-upload-service"
              className="flex items-center gap-3 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-pink-500 hover:bg-pink-50 transition-colors cursor-pointer"
            >
              <Upload className="w-5 h-5 text-gray-400" />
              <span className="text-sm text-gray-600">
                {fileName || 'Загрузить документ'}
              </span>
            </label>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-pink-600 text-white py-3 rounded-lg hover:bg-pink-700 transition-colors shadow-md"
          >
            Отправить зая��ку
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