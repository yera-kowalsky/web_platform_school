import React from 'react';
import { Check, Clock, User } from 'lucide-react';

interface RouteStep {
  role: string;
  name: string;
  status: 'completed' | 'current' | 'pending';
}

interface RequestRouteMapProps {
  requestType: string;
  approvalHistory: any[];
}

// Определяем маршруты для каждого типа заявки
const getRouteSteps = (requestType: string): RouteStep[] => {
  const routes: { [key: string]: RouteStep[] } = {
    'Отпуск': [
      { role: 'Инициатор', name: 'Отправка заявки', status: 'pending' },
      { role: 'Директор', name: 'Абдулдаев Ерхан', status: 'pending' },
      { role: 'HR', name: 'Айганым Айганым', status: 'pending' },
      { role: 'Бухгалтерия', name: 'Бухгалтер', status: 'pending' },
      { role: 'Завершено', name: 'Приказ готов', status: 'pending' }
    ],
    'Пригласить гостя': [
      { role: 'Инициатор', name: 'Отправка заявки', status: 'pending' },
      { role: 'Директор', name: 'Абдулдаев Ерхан', status: 'pending' },
      { role: 'Завершено', name: 'Пропуск готов', status: 'pending' }
    ],
    'Запросить кабинет': [
      { role: 'Инициатор', name: 'Отправка заявки', status: 'pending' },
      { role: 'Зам. директор', name: 'Алписова Меруерт', status: 'pending' },
      { role: 'Завершено', name: 'Кабинет забронирован', status: 'pending' }
    ],
    'АХО': [
      { role: 'Инициатор', name: 'Отправка заявки', status: 'pending' },
      { role: 'Завхоз', name: 'Кунадилова Рахима', status: 'pending' },
      { role: 'Завершено', name: 'Работа выполнена', status: 'pending' }
    ],
    'Канцтовары': [
      { role: 'Инициатор', name: 'Отправка заявки', status: 'pending' },
      { role: 'Снабженец', name: 'Арлан Арлан', status: 'pending' },
      { role: 'Завхоз', name: 'Кунадилова Рахима', status: 'pending' },
      { role: 'Завершено', name: 'Товар готов', status: 'pending' }
    ],
    'Договор ГПХ': [
      { role: 'Инициатор', name: 'Отправка заявки', status: 'pending' },
      { role: 'Директор', name: 'Абдулдаев Ерхан', status: 'pending' },
      { role: 'Юрист', name: 'Ырысбай Рахымжан', status: 'pending' },
      { role: 'Завершено', name: 'Договор готов', status: 'pending' }
    ],
    'Оплата за товар': [
      { role: 'Инициатор', name: 'Отправка заявки', status: 'pending' },
      { role: 'Директор', name: 'Абдулдаев Ерхан', status: 'pending' },
      { role: 'Снабженец', name: 'Арлан Арлан', status: 'pending' },
      { role: 'Юрист', name: 'Ырысбай Рахымжан', status: 'pending' },
      { role: 'Завершено', name: 'Оплата выполнена', status: 'pending' }
    ],
    'Оказание услуг': [
      { role: 'Инициатор', name: 'Отправка заявки', status: 'pending' },
      { role: 'Директор', name: 'Абдулдаев Ерхан', status: 'pending' },
      { role: 'Снабженец', name: 'Арлан Арлан', status: 'pending' },
      { role: 'Юрист', name: 'Ырысбай Рахымжан', status: 'pending' },
      { role: 'Завершено', name: 'Договор оформлен', status: 'pending' }
    ],
    'Аванс': [
      { role: 'Инициатор', name: 'Отправка заявки', status: 'pending' },
      { role: 'Директор', name: 'Абдулдаев Ерхан', status: 'pending' },
      { role: 'Бухгалтерия', name: 'Бухгалтер', status: 'pending' },
      { role: 'Завершено', name: 'Аванс выдан', status: 'pending' }
    ],
    'Справка с места работы': [
      { role: 'Инициатор', name: 'Отправка заявки', status: 'pending' },
      { role: 'HR', name: 'Айганым Айганым', status: 'pending' },
      { role: 'Завершено', name: 'Справка готова', status: 'pending' }
    ],
    'Отгул': [
      { role: 'Инициатор', name: 'Отправка заявки', status: 'pending' },
      { role: 'Директор', name: 'Абдулдаев Ерхан', status: 'pending' },
      { role: 'Завершено', name: 'Одобрено', status: 'pending' }
    ]
  };

  return routes[requestType] || [
    { role: 'Инициатор', name: 'Отправка заявки', status: 'pending' },
    { role: 'Руководитель', name: 'На рассмотрении', status: 'pending' },
    { role: 'Завершено', name: 'Готово', status: 'pending' }
  ];
};

export default function RequestRouteMap({ requestType, approvalHistory }: RequestRouteMapProps) {
  const steps = getRouteSteps(requestType);

  // Определяем статус каждого шага на основе истории согласования
  const getStepStatus = (stepIndex: number): 'completed' | 'current' | 'pending' => {
    if (stepIndex === 0) return 'completed'; // Инициатор всегда completed

    // Проверяем по истории
    const historyLength = approvalHistory.length;
    
    // Последний шаг в истории
    const lastHistoryStep = approvalHistory[historyLength - 1];
    
    // Если заявка завершена или отклонена
    if (lastHistoryStep?.action === 'completed') {
      return stepIndex === steps.length - 1 ? 'completed' : 
             stepIndex < steps.length - 1 ? 'completed' : 'pending';
    }
    
    if (lastHistoryStep?.action === 'rejected') {
      return stepIndex <= historyLength - 1 ? 'completed' : 'pending';
    }

    // Определяем текущий шаг
    if (stepIndex < historyLength) {
      return 'completed';
    } else if (stepIndex === historyLength) {
      return 'current';
    } else {
      return 'pending';
    }
  };

  const getStepIcon = (status: 'completed' | 'current' | 'pending') => {
    switch (status) {
      case 'completed':
        return <Check className="w-4 h-4 text-white" />;
      case 'current':
        return <Clock className="w-4 h-4 text-white" />;
      case 'pending':
        return <User className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStepColor = (status: 'completed' | 'current' | 'pending') => {
    switch (status) {
      case 'completed':
        return 'bg-green-500';
      case 'current':
        return 'bg-blue-500';
      case 'pending':
        return 'bg-gray-300';
    }
  };

  const getLineColor = (status: 'completed' | 'current' | 'pending') => {
    return status === 'completed' ? 'bg-green-500' : 'bg-gray-300';
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md">
      <h3 className="text-lg text-gray-900 mb-6">Маршрут согласования</h3>

      {/* Desktop View - Horizontal */}
      <div className="hidden md:block">
        <div className="relative">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const status = getStepStatus(index);
              return (
                <React.Fragment key={index}>
                  {/* Step */}
                  <div className="flex flex-col items-center" style={{ flex: index === steps.length - 1 ? '0 0 auto' : '1' }}>
                    {/* Circle */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getStepColor(status)} shadow-md relative z-10`}>
                      {getStepIcon(status)}
                    </div>
                    {/* Label */}
                    <div className="mt-3 text-center">
                      <p className={`text-xs ${status === 'pending' ? 'text-gray-400' : 'text-gray-700'}`}>
                        {step.role}
                      </p>
                      <p className={`text-xs mt-1 ${status === 'completed' ? 'text-green-600' : status === 'current' ? 'text-blue-600' : 'text-gray-400'}`}>
                        {step.name}
                      </p>
                    </div>
                  </div>

                  {/* Line between steps */}
                  {index < steps.length - 1 && (
                    <div className="flex-1 h-1 mx-2 relative" style={{ top: '-28px' }}>
                      <div className={`h-full ${getLineColor(status)}`} />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile View - Vertical */}
      <div className="md:hidden">
        <div className="relative pl-8">
          {/* Vertical line */}
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-300" />

          {steps.map((step, index) => {
            const status = getStepStatus(index);
            return (
              <div key={index} className="relative pb-8 last:pb-0">
                {/* Circle */}
                <div className={`absolute left-0 w-10 h-10 rounded-full flex items-center justify-center ${getStepColor(status)} shadow-md`}>
                  {getStepIcon(status)}
                </div>

                {/* Colored segment on line */}
                {index < steps.length - 1 && (
                  <div className={`absolute left-[19px] top-10 w-0.5 h-8 ${getLineColor(status)}`} />
                )}

                {/* Content */}
                <div className="ml-16">
                  <p className={`text-sm ${status === 'pending' ? 'text-gray-400' : 'text-gray-700'}`}>
                    {step.role}
                  </p>
                  <p className={`text-xs mt-1 ${status === 'completed' ? 'text-green-600' : status === 'current' ? 'text-blue-600' : 'text-gray-400'}`}>
                    {step.name}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
