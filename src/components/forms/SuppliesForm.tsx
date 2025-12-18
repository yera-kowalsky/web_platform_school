import React, { useState } from 'react';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';

interface UserData {
  fullName: string;
  position: string;
  phone: string;
  office: string;
  email: string;
}

interface SuppliesFormProps {
  userData: UserData | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

interface Supply {
  name: string;
  quantity: string;
}

export default function SuppliesForm({ userData, onSubmit, onCancel }: SuppliesFormProps) {
  const [supplies, setSupplies] = useState<Supply[]>([
    { name: '', quantity: '' }
  ]);

  const handleAddSupply = () => {
    setSupplies([...supplies, { name: '', quantity: '' }]);
  };

  const handleRemoveSupply = (index: number) => {
    if (supplies.length > 1) {
      setSupplies(supplies.filter((_, i) => i !== index));
    }
  };

  const handleSupplyChange = (index: number, field: keyof Supply, value: string) => {
    const newSupplies = [...supplies];
    newSupplies[index][field] = value;
    setSupplies(newSupplies);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ supplies });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={onCancel} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <div>
          <h2 className="text-2xl text-gray-900">Заявка на канцтовары</h2>
          <p className="text-sm text-gray-500">Запрос канцелярских принадлежностей</p>
        </div>
      </div>

      {/* Auto-filled Information */}
      <div className="bg-lime-50 border border-lime-200 rounded-2xl p-6">
        <h3 className="text-sm text-lime-900 mb-4">Информация об инициаторе</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-lime-700 mb-1">ФИО</p>
            <p className="text-sm text-lime-900">{userData?.fullName || 'Иванов Иван Иванович'}</p>
          </div>
          <div>
            <p className="text-xs text-lime-700 mb-1">Подразделение</p>
            <p className="text-sm text-lime-900">{userData?.office || 'Средняя школа'}</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-md space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            Укажите необходимые канцелярские товары и их количество. 
            Заявка будет рассмотрена завхозом или складским менеджером.
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="block text-sm text-gray-700">
              Список канцтоваров <span className="text-red-500">*</span>
            </label>
            <button
              type="button"
              onClick={handleAddSupply}
              className="flex items-center gap-2 px-3 py-2 text-sm text-lime-600 hover:bg-lime-50 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Добавить товар
            </button>
          </div>

          <div className="space-y-3">
            {supplies.map((supply, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4 relative">
                {supplies.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveSupply(index)}
                    className="absolute top-2 right-2 p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="md:col-span-2">
                    <label className="block text-xs text-gray-600 mb-1">Наименование товара</label>
                    <input
                      type="text"
                      value={supply.name}
                      onChange={(e) => handleSupplyChange(index, 'name', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent text-sm"
                      placeholder="Например: Ручка синяя, Бумага А4, Маркеры"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Количество</label>
                    <input
                      type="number"
                      value={supply.quantity}
                      onChange={(e) => handleSupplyChange(index, 'quantity', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent text-sm"
                      placeholder="0"
                      min="1"
                      required
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Common Items Suggestion */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="text-xs text-gray-600 mb-3">Часто запрашиваемые товары:</p>
          <div className="flex flex-wrap gap-2">
            {['Ручка', 'Карандаш', 'Бумага А4', 'Маркеры', 'Скрепки', 'Степлер', 'Папка', 'Ножницы'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  const lastIndex = supplies.length - 1;
                  if (!supplies[lastIndex].name) {
                    handleSupplyChange(lastIndex, 'name', item);
                  } else {
                    setSupplies([...supplies, { name: item, quantity: '1' }]);
                  }
                }}
                className="px-3 py-1 bg-white border border-gray-300 rounded-full text-xs text-gray-700 hover:bg-lime-50 hover:border-lime-500 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-lime-600 text-white py-3 rounded-lg hover:bg-lime-700 transition-colors shadow-md"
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