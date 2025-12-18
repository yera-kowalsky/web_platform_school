// Определение маршрутов для каждого типа заявки

export interface RouteStep {
  role: string;
  name: string;
  actions?: string[];
}

export const REQUEST_ROUTES: { [key: string]: RouteStep[] } = {
  'Пригласить гостя': [
    { role: 'Инициатор', name: 'Отправка заявки' },
    { role: 'Директор', name: 'Абдулдаев Ерхан', actions: ['approve', 'reject'] },
    { role: 'Охрана', name: 'Охрана школы' },
    { role: 'Завершено', name: 'Гость допущен' }
  ],
  
  'Запросить кабинет': [
    { role: 'Инициатор', name: 'Отправка заявки' },
    { role: 'зам директор', name: 'Алписова Меруерт', actions: ['approve', 'reject'] },
    { role: 'Завершено', name: 'Кабинет забронирован' }
  ],
  
  'АХО': [
    { role: 'Инициатор', name: 'Отправка заявки' },
    { role: 'Завхоз', name: 'Кунадилова Рахима', actions: ['completed', 'reject'] },
    { role: 'Завершено', name: 'Работа выполнена' }
  ],
  
  'Справка с места работы': [
    { role: 'Инициатор', name: 'Отправка заявки' },
    { role: 'HR', name: 'Айганым Айганым', actions: ['completed', 'reject'] },
    { role: 'Завершено', name: 'Справка готова' }
  ],
  
  'Отпуск': [
    { role: 'Инициатор', name: 'Отправка заявки' },
    { role: 'Руководитель отдела', name: 'Руководитель', actions: ['approve', 'reject'] },
    { role: 'Директор', name: 'Абдулдаев Ерхан', actions: ['approve', 'reject'] },
    { role: 'HR', name: 'Айганым Айганым', actions: ['completed', 'send_back'] },
    { role: 'Бухгалтерия', name: 'Бухгалтер', actions: ['paid'] },
    { role: 'Завершено', name: 'Отпуск оформлен' }
  ],

  'Социальный отпуск': [
    { role: 'Инициатор', name: 'Отправка заявки' },
    { role: 'Руководитель отдела', name: 'Руководитель', actions: ['approve', 'reject'] },
    { role: 'Директор', name: 'Абдулдаев Ерхан', actions: ['approve', 'reject'] },
    { role: 'HR', name: 'Айганым Айганым', actions: ['completed', 'send_back'] },
    { role: 'Завершено', name: 'Отпуск оформлен' }
  ],
  
  'Справка о зарплате': [
    { role: 'Инициатор', name: 'Отправка заявки' },
    { role: 'Бухгалтерия', name: 'Бухгалтер', actions: ['completed', 'send_back'] },
    { role: 'Завершено', name: 'Справка готова' }
  ],
  
  'Аванс': [
    { role: 'Инициатор', name: 'Отправка заявки' },
    { role: 'Директор', name: 'Абдулдаев Ерхан', actions: ['approve', 'reject'] },
    { role: 'Бухгалтерия', name: 'Бухгалтер', actions: ['paid'] },
    { role: 'Завершено', name: 'Аванс выплачен' }
  ],
  
  'Оплата за товар': [
    { role: 'Инициатор', name: 'Отправка заявки' },
    { role: 'Склад', name: 'Склад', actions: ['in_stock', 'out_of_stock'] },
    { role: 'Снабженец/Завхоз', name: 'Снабженец или Завхоз' },
    { role: 'Директор', name: 'Абдулдаев Ерхан', actions: ['approve', 'reject'] },
    { role: 'Юрист', name: 'Ырысбай Рахымжан', actions: ['completed', 'send_back'] },
    { role: 'Бухгалтерия', name: 'Бухгалтер', actions: ['paid'] },
    { role: 'Снабженец', name: 'Арлан Арлан', actions: ['goods_arrived'] },
    { role: 'Завершено', name: 'Товар получен' }
  ],
  
  'Оказание услуг': [
    { role: 'Инициатор', name: 'Отправка заявки' },
    { role: 'Снабженец', name: 'Арлан Арлан', actions: ['send_to_director'] },
    { role: 'Директор', name: 'Абдулдаев Ерхан', actions: ['approve', 'reject'] },
    { role: 'Юрист', name: 'Ырысбай Рахымжан', actions: ['completed', 'send_back'] },
    { role: 'Бухгалтерия', name: 'Бухгалтер', actions: ['paid'] },
    { role: 'Снабженец', name: 'Арлан Арлан', actions: ['service_completed'] },
    { role: 'Завершено', name: 'Услуга оказана' }
  ],
  
  'Договор ГПХ': [
    { role: 'Инициатор', name: 'Отправка заявки' },
    { role: 'Директор', name: 'Абдулдаев Ерхан', actions: ['approve', 'reject'] },
    { role: 'Юрист', name: 'Ырысбай Рахымжан', actions: ['completed'] },
    { role: 'Бухгалтерия', name: 'Бухгалтер (уведомление)' },
    { role: 'Кадры', name: 'Кадры (уведомление)' },
    { role: 'Завершено', name: 'Договор готов' }
  ],
  
  'Отгул': [
    { role: 'Инициатор', name: 'Отправка заявки' },
    { role: 'Руководитель отдела', name: 'Руководитель', actions: ['approve', 'reject'] },
    { role: 'Директор', name: 'Абдулдаев Ерхан (уведомление)' },
    { role: 'Завершено', name: 'Одобрено/Отказано' }
  ],
  
  'Канцтовары': [
    { role: 'Инициатор', name: 'Отправка заявки' },
    { role: 'Завхоз', name: 'Кунадилова Рахима', actions: ['completed', 'reject'] },
    { role: 'Завершено', name: 'Канцтовары готовы' }
  ]
};
