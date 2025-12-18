import React, { useState } from 'react';
import { ArrowLeft, Calendar, Clock, MapPin, FileText, Laptop, AlertCircle } from 'lucide-react';

interface UserData {
  fullName: string;
  position: string;
  department: string;
  phone: string;
  office: string;
  email: string;
}

interface ITSupportFormProps {
  userData: UserData | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

const problemOptions = [
  { id: 'computer', label: 'Проблема с компьютером', icon: '💻' },
  { id: 'printer', label: 'Принтер', icon: '🖨️' },
  { id: 'monitor', label: 'Монитор', icon: '🖥️' },
  { id: 'cartridge', label: 'Замена картриджа', icon: '🖊️' },
  { id: 'internet', label: 'Проблема с интернетом', icon: '🌐' },
  { id: 'mouse_keyboard', label: 'Мышка/клавиатура', icon: '⌨️' },
  { id: 'phone', label: 'Телефон', icon: '📞' },
  { id: 'other', label: 'Другое', icon: '📋' }
];

export default function ITSupportForm({ userData, onSubmit, onCancel }: ITSupportFormProps) {
  const [selectedProblems, setSelectedProblems] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('');
  const [roomNumber, setRoomNumber] = useState(userData?.office || '');

  const handleProblemToggle = (problemId: string) => {
    setSelectedProblems(prev => 
      prev.includes(problemId)
        ? prev.filter(id => id !== problemId)
        : [...prev, problemId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedProblems.length === 0) {
      alert('Пожалуйста, выберите хотя бы одну проблему');
      return;
    }

    if (!description.trim()) {
      alert('Пожалуйста, опишите проблему');
      return;
    }

    if (!visitDate || !visitTime) {
      alert('Пожалуйста, укажите дату и время, когда вы будете в кабинете');
      return;
    }

    if (!roomNumber.trim()) {
      alert('Пожалуйста, укажите номер кабинета');
      return;
    }

    const selectedProblemLabels = selectedProblems.map(id => 
      problemOptions.find(p => p.id === id)?.label
    );

    onSubmit({
      problems: selectedProblemLabels,
      description,
      visitDate,
      visitTime,
      roomNumber
    });
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-[#F0F2F5] pb-6">
      <div className="max-w-3xl mx-auto">
        {/* Заголовок */}
        <div className="bg-white shadow-sm sticky top-0 z-10">
          <div className="flex items-center gap-3 p-4">
            <button
              onClick={onCancel}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex items-center gap-2">
              <Laptop className="w-6 h-6 text-purple-600" />
              <h1 className="text-lg md:text-xl font-semibold text-gray-900">
                Заявка на IT-поддержку
              </h1>
            </div>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* Информация о заявителе */}
          <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Информация о заявителе</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">ФИО</label>
                <input
                  type="text"
                  value={userData?.fullName || ''}
                  disabled
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Должность</label>
                <input
                  type="text"
                  value={userData?.position || ''}
                  disabled
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Департамент</label>
                <input
                  type="text"
                  value={userData?.department || ''}
                  disabled
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Телефон</label>
                <input
                  type="text"
                  value={userData?.phone || ''}
                  disabled
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Дата подачи заявки</label>
                <input
                  type="text"
                  value={new Date().toLocaleDateString('ru-RU')}
                  disabled
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900"
                />
              </div>
            </div>
          </div>

          {/* Чек-лист проблем */}
          <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="w-5 h-5 text-purple-600" />
              <h2 className="text-base font-semibold text-gray-900">
                Выберите проблему (можно несколько)
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {problemOptions.map((problem) => (
                <label
                  key={problem.id}
                  className={`
                    flex items-center gap-3 p-3 md:p-4 border-2 rounded-xl cursor-pointer transition-all
                    ${selectedProblems.includes(problem.id)
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                    }
                  `}
                >
                  <input
                    type="checkbox"
                    checked={selectedProblems.includes(problem.id)}
                    onChange={() => handleProblemToggle(problem.id)}
                    className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
                  />
                  <span className="text-2xl">{problem.icon}</span>
                  <span className={`text-sm md:text-base flex-1 ${
                    selectedProblems.includes(problem.id) ? 'text-purple-900 font-medium' : 'text-gray-700'
                  }`}>
                    {problem.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Описание проблемы */}
          <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-purple-600" />
              <h2 className="text-base font-semibold text-gray-900">Описание проблемы</h2>
            </div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Опишите проблему подробно..."
              rows={5}
              className="w-full px-3 md:px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-sm md:text-base"
            />
            <p className="text-xs text-gray-500 mt-2">
              Чем подробнее вы опишете проблему, тем быстрее мы сможем её решить
            </p>
          </div>

          {/* Дата и время визита */}
          <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-purple-600" />
              <h2 className="text-base font-semibold text-gray-900">
                Когда вы будете в кабинете?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">Дата</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    min={today}
                    className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2">Время</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="time"
                    value={visitTime}
                    onChange={(e) => setVisitTime(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Номер кабинета */}
          <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-purple-600" />
              <h2 className="text-base font-semibold text-gray-900">Номер кабинета</h2>
            </div>
            <input
              type="text"
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
              placeholder="Например: 205"
              className="w-full px-3 md:px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm md:text-base"
            />
          </div>

          {/* Информационное сообщение */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-blue-900 mb-1">
                  ⏳ Время обработки заявки
                </h4>
                <p className="text-xs text-blue-800">
                  Заявка будет обработана от 2 часов до 2 рабочих дней в зависимости от сложности. 
                  Пожалуйста, ожидайте уведомления о статусе выполнения.
                </p>
              </div>
            </div>
          </div>

          {/* Кнопки */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors font-medium"
            >
              Отменить
            </button>
            <button
              type="submit"
              onClick={handleSubmit}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-xl hover:from-purple-700 hover:to-purple-600 transition-all shadow-md hover:shadow-lg font-medium"
            >
              Отправить заявку
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
