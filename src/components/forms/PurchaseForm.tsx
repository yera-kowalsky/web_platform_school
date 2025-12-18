import React, { useState } from 'react';
import { ArrowLeft, Plus, Trash2, Upload, X } from 'lucide-react';

interface UserData {
  fullName: string;
  position: string;
  phone: string;
  office: string;
  email: string;
  department: string;
}

interface PurchaseFormProps {
  userData: UserData | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

interface Item {
  id: number;
  name: string;
  characteristics: string;
  quantity: string;
}

export default function PurchaseForm({ userData, onSubmit, onCancel }: PurchaseFormProps) {
  const [items, setItems] = useState<Item[]>([
    { id: 1, name: '', characteristics: '', quantity: '' }
  ]);
  const [documents, setDocuments] = useState<string[]>([]);
  const [uploadInput, setUploadInput] = useState('');

  const getCurrentDateTime = () => {
    const now = new Date();
    return now.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleAddItem = () => {
    const newId = items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1;
    setItems([...items, { id: newId, name: '', characteristics: '', quantity: '' }]);
  };

  const handleRemoveItem = (id: number) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const handleItemChange = (id: number, field: keyof Omit<Item, 'id'>, value: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileNames = Array.from(files).map(f => f.name);
      setDocuments([...documents, ...fileNames]);
      // Reset input
      e.target.value = '';
    }
  };

  const handleRemoveDocument = (index: number) => {
    setDocuments(documents.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all items
    const allItemsValid = items.every(item => 
      item.name.trim() !== '' && 
      item.characteristics.trim() !== '' && 
      item.quantity.trim() !== ''
    );

    if (!allItemsValid) {
      alert('Пожалуйста, заполните все поля таблицы товаров');
      return;
    }

    onSubmit({ 
      items, 
      documents,
      submittedAt: new Date().toISOString() 
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button 
          type="button"
          onClick={onCancel} 
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <div>
          <h2 className="text-gray-900">Оплата за товар</h2>
          <p className="text-sm text-gray-500">Бухгалтерия - Закупка товара</p>
        </div>
      </div>

      {/* Auto-filled Information */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
        <h3 className="text-sm text-blue-900 mb-4">Информация об инициаторе (автозаполнение)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-blue-700 mb-1">ФИО</p>
            <p className="text-sm text-blue-900">{userData?.fullName || 'Не указано'}</p>
          </div>
          <div>
            <p className="text-xs text-blue-700 mb-1">Должность</p>
            <p className="text-sm text-blue-900">{userData?.position || 'Не указано'}</p>
          </div>
          <div>
            <p className="text-xs text-blue-700 mb-1">Департамент</p>
            <p className="text-sm text-blue-900">{userData?.department || userData?.office || 'Не указано'}</p>
          </div>
          <div>
            <p className="text-xs text-blue-700 mb-1">Номер телефона</p>
            <p className="text-sm text-blue-900">{userData?.phone || 'Не указано'}</p>
          </div>
          <div>
            <p className="text-xs text-blue-700 mb-1">Дата и время подачи</p>
            <p className="text-sm text-blue-900">{getCurrentDateTime()}</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-md space-y-6">
        {/* Table Header */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="block text-sm text-gray-900">
              Список товаров <span className="text-red-500">*</span>
            </label>
            <button
              type="button"
              onClick={handleAddItem}
              className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Добавить строку
            </button>
          </div>

          {/* Table */}
          <div className="border border-gray-300 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left text-xs text-gray-700 w-12">№</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-700">Наименование товара</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-700">Характеристика</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-700 w-32">Количество</th>
                  <th className="px-4 py-3 w-12"></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr key={item.id} className="border-t border-gray-200">
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {index + 1}
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => handleItemChange(item.id, 'name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        placeholder="Название товара"
                        required
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={item.characteristics}
                        onChange={(e) => handleItemChange(item.id, 'characteristics', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        placeholder="Характеристики"
                        required
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => handleItemChange(item.id, 'quantity', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        placeholder="Кол-во"
                        min="1"
                        required
                      />
                    </td>
                    <td className="px-4 py-3">
                      {items.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(item.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Document Upload */}
        <div>
          <label className="block text-sm text-gray-900 mb-2">
            Прикрепить документы
          </label>
          <p className="text-xs text-gray-500 mb-3">
            Коммерческое предложение, фото, спецификация и т.п.
          </p>
          
          <div className="relative">
            <input
              type="file"
              onChange={handleFileChange}
              className="hidden"
              id="file-upload-purchase"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
              multiple
            />
            <label
              htmlFor="file-upload-purchase"
              className="flex items-center justify-center gap-3 px-4 py-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors cursor-pointer"
            >
              <Upload className="w-5 h-5 text-gray-400" />
              <span className="text-sm text-gray-600">
                Добавить документ
              </span>
            </label>
          </div>

          {/* Document List */}
          {documents.length > 0 && (
            <div className="mt-3 space-y-2">
              {documents.map((doc, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between px-4 py-2 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <span className="text-sm text-gray-700">{doc}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveDocument(index)}
                    className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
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