import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'ru' | 'kk' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'ru';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return getTranslation(key, language);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Функция для получения перевода по ключу
const getTranslation = (key: string, lang: Language): string => {
  const keys = key.split('.');
  let value: any = translations[lang];
  
  for (const k of keys) {
    if (value && typeof value === 'object') {
      value = value[k];
    } else {
      return key; // Возвращаем ключ, если перевод не найден
    }
  }
  
  return typeof value === 'string' ? value : key;
};

// Переводы
const translations: Record<Language, any> = {
  ru: {
    common: {
      back: 'Назад',
      submit: 'Отправить',
      cancel: 'Отмена',
      save: 'Сохранить',
      delete: 'Удалить',
      edit: 'Редактировать',
      search: 'Поиск',
      filter: 'Фильтр',
      loading: 'Загрузка...',
      error: 'Ошибка',
      success: 'Успешно',
      yes: 'Да',
      no: 'Нет',
      approve: 'Одобрить',
      reject: 'Отклонить',
      pending: 'В ожидании',
      approved: 'Одобрено',
      rejected: 'Отклонено',
      completed: 'Завершено',
      inStock: 'Есть на складе',
      notInStock: 'Нет на складе'
    },
    header: {
      title: 'Spectrum International School',
      subtitle: 'Система документооборота',
      logout: 'Выход',
      profile: 'Профиль'
    },
    navigation: {
      home: 'Главная',
      newRequest: 'Новая заявка',
      myRequests: 'Мои заявки',
      profile: 'Профиль'
    },
    home: {
      welcome: 'Добро пожаловать',
      description: 'Управление внутренними процессами школы',
      quickActions: 'Быстрые действия',
      createRequest: 'Создать заявку',
      createRequestDesc: 'Начать новую заявку',
      viewRequests: 'Просмотр заявок',
      viewRequestsDesc: 'Просмотр всех ваших заявок',
      recentActivity: 'Недавняя активность',
      noActivity: 'Нет недавней активности',
      statistics: 'Статистика',
      totalRequests: 'Всего заявок',
      pendingRequests: 'В ожидании',
      approvedRequests: 'Одобрено',
      rejectedRequests: 'Отклонено'
    },
    newRequest: {
      title: 'Начать процесс',
      description: 'Выберите тип заявки, которую хотите создать',
      accounting: 'Бухгалтерия',
      accountingDesc: 'Аванс и справки о зарплате',
      accountingTitle: 'Бухгалтерия',
      accountingSubtitle: 'Выберите тип бухгалтерской заявки'
    },
    requests: {
      guest: 'Пригласить гостя',
      guestDesc: 'Заявка для пропуска гостей через охрану',
      room: 'Запросить кабинет',
      roomDesc: 'Бронирование помещения',
      maintenance: 'АХО',
      maintenanceDesc: 'Административно-хозяйственные заявки',
      leave: 'HR – Отпуск',
      leaveDesc: 'Заявка на отпуск',
      salaryReference: 'Справка о зарплате',
      salaryReferenceDesc: 'Запрос справки из бухгалтерии',
      advance: 'Заявка на аванс',
      advanceDesc: 'Запрос аванса от зарплаты',
      purchase: 'Оплата за товар',
      purchaseDesc: 'Заявка на закупку товара',
      service: 'Оказание услуг',
      serviceDesc: 'Заявка на оплату услуг',
      contract: 'Договор ГПХ',
      contractDesc: 'Привлечение внешнего специалиста',
      timeoff: 'Отгул',
      timeoffDesc: 'Краткосрочное отсутствие',
      supplies: 'Канцтовары',
      suppliesDesc: 'Запрос канцелярских товаров'
    },
    myRequests: {
      title: 'Мои заявки',
      description: 'Просмотр и управление всеми вашими заявками',
      filter: 'Фильтр',
      all: 'Все',
      pending: 'В ожидании',
      approved: 'Одобрено',
      rejected: 'Отклонено',
      noRequests: 'Нет заявок',
      noRequestsDesc: 'У вас пока нет ни одной заявки',
      status: 'Статус',
      createdAt: 'Создано',
      viewDetails: 'Подробнее'
    },
    profile: {
      title: 'Профиль',
      personalInfo: 'Личная информация',
      name: 'Имя',
      email: 'Email',
      role: 'Роль',
      department: 'Отдел',
      phone: 'Телефон',
      settings: 'Настройки',
      language: 'Язык',
      notifications: 'Уведомления',
      changePassword: 'Изменить пароль'
    },
    login: {
      title: 'Вход в систему',
      subtitle: 'Система документооборота',
      email: 'Email',
      password: 'Пароль',
      rememberMe: 'Запомнить меня',
      forgotPassword: 'Забыли пароль?',
      login: 'Войти',
      testAccounts: 'Тестовые аккаунты',
      allPassword: 'Пароль для всех: AAaa1234'
    },
    roles: {
      director: 'Директор',
      hr: 'HR Менеджер',
      accountant: 'Бухгалтер',
      housekeeper: 'Завхоз',
      security: 'Охрана',
      teacher: 'Учитель',
      academic_head: 'Зам. по учебной части',
      office_manager: 'Офис-менеджер',
      employee: 'Сотрудник'
    },
    forms: {
      initiator: 'Инициатор',
      department: 'Отдел',
      date: 'Дата',
      description: 'Описание',
      attachments: 'Вложения',
      comments: 'Комментарии',
      addComment: 'Добавить комментарий',
      approve: 'Одобрить',
      reject: 'Отклонить',
      submit: 'Отправить',
      // Guest form
      guestName: 'Имя гостя',
      guestCompany: 'Компания',
      visitDate: 'Дата визита',
      visitTime: 'Время визита',
      visitPurpose: 'Цель визита',
      // Room form
      roomNumber: 'Номер кабинета',
      startDate: 'Дата начала',
      endDate: 'Дата окончания',
      startTime: 'Время начала',
      endTime: 'Время окончания',
      purpose: 'Цель',
      // Maintenance form
      location: 'Местоположение',
      urgency: 'Срочность',
      low: 'Низкая',
      medium: 'Средняя',
      high: 'Высокая',
      // Leave form
      leaveType: 'Тип отпуска',
      annual: 'Ежегодный',
      sick: 'Больничный',
      unpaid: 'Неоплачиваемый',
      // Advance form
      amount: 'Сумма',
      reason: 'Причина',
      // Purchase form
      itemName: 'Наименование товара',
      quantity: 'Количество',
      unitPrice: 'Цена за единицу',
      totalPrice: 'Общая стоимость',
      supplier: 'Поставщик',
      inStock: 'Есть на складе?',
      // Service form
      serviceName: 'Наименование услуги',
      serviceProvider: 'Поставщик услуг',
      serviceCost: 'Стоимость услуги',
      // Contract form
      contractorName: 'Имя подрядчика',
      contractPeriod: 'Период договора',
      contractAmount: 'Сумма договора',
      workDescription: 'Описание работ',
      // Timeoff form
      timeoffDate: 'Дата отгула',
      timeoffReason: 'Причина отгула',
      // Supplies form
      suppliesItem: 'Наименование',
      suppliesQuantity: 'Количество'
    },
    requestDetail: {
      title: 'Детали заявки',
      requestId: 'ID заявки',
      status: 'Статус',
      type: 'Тип',
      createdAt: 'Создано',
      updatedAt: 'Обновлено',
      initiator: 'Инициатор',
      approvalRoute: 'Маршрут согласования',
      history: 'История',
      yourAction: 'Ваше действие',
      actionRequired: 'Требуется действие',
      waitingFor: 'Ожидание',
      comment: 'Комментарий',
      addComment: 'Добавить комментарий (необязательно)',
      approve: 'Одобрить',
      reject: 'Отклонить',
      inStock: 'Есть на складе',
      notInStock: 'Нет на складе'
    },
    status: {
      pending: 'В ожидании',
      approved: 'Одобрено',
      rejected: 'Отклонено',
      completed: 'Завершено',
      in_progress: 'В процессе',
      waiting: 'Ожидание'
    }
  },
  kk: {
    common: {
      back: 'Артқа',
      submit: 'Жіберу',
      cancel: 'Болдырмау',
      save: 'Сақтау',
      delete: 'Жою',
      edit: 'Өңдеу',
      search: 'Іздеу',
      filter: 'Сүзгі',
      loading: 'Жүктелуде...',
      error: 'Қате',
      success: 'Сәтті',
      yes: 'Иә',
      no: 'Жоқ',
      approve: 'Мақұлдау',
      reject: 'Қабылдамау',
      pending: 'Күтілуде',
      approved: 'Мақұлданды',
      rejected: 'Қабылданбады',
      completed: 'Аяқталды',
      inStock: 'Қоймада бар',
      notInStock: 'Қоймада жоқ'
    },
    header: {
      title: 'Spectrum International School',
      subtitle: 'Құжат айналымы жүйесі',
      logout: 'Шығу',
      profile: 'Профиль'
    },
    navigation: {
      home: 'Басты бет',
      newRequest: 'Жаңа өтінім',
      myRequests: 'Менің өтінімдерім',
      profile: 'Профиль'
    },
    home: {
      welcome: 'Қош келдіңіз',
      description: 'Мектептің ішкі процестерін басқару',
      quickActions: 'Жылдам әрекеттер',
      createRequest: 'Өтінім жасау',
      createRequestDesc: 'Жаңа өтінім бастау',
      viewRequests: 'Өтінімдерді қарау',
      viewRequestsDesc: 'Барлық өтінімдеріңізді қарау',
      recentActivity: 'Соңғы белсенділік',
      noActivity: 'Соңғы белсенділік жоқ',
      statistics: 'Статистика',
      totalRequests: 'Барлық өтінімдер',
      pendingRequests: 'Күтілуде',
      approvedRequests: 'Мақұлданды',
      rejectedRequests: 'Қабылданбады'
    },
    newRequest: {
      title: 'Процесті бастау',
      description: 'Жасағыңыз келетін өтінім түрін таңдаңыз',
      accounting: 'Бухгалтерия',
      accountingDesc: 'Аванс және жалақы туралы анықтамалар',
      accountingTitle: 'Бухгалтерия',
      accountingSubtitle: 'Бухгалтерлік өтінім түрін таңдаңыз'
    },
    requests: {
      guest: 'Қонақты шақыру',
      guestDesc: 'Қонақтарды күзет арқылы өткізу өтінімі',
      room: 'Кабинет сұрау',
      roomDesc: 'Бөлмені брондау',
      maintenance: 'АШО',
      maintenanceDesc: 'Әкімшілік-шаруашылық өтінімдер',
      leave: 'HR – Демалыс',
      leaveDesc: 'Демалысқа өтінім',
      salaryReference: 'Жалақы туралы анықтама',
      salaryReferenceDesc: 'Бухгалтериядан анықтама сұрау',
      advance: 'Аванс өтінімі',
      advanceDesc: 'Жалақыдан аванс сұрау',
      purchase: 'Тауар үшін төлем',
      purchaseDesc: 'Тауар сатып алуға өтінім',
      service: 'Қызмет көрсету',
      serviceDesc: 'Қызметтерді төлеуге өтінім',
      contract: 'АШК шарты',
      contractDesc: 'Сыртқы маманды тарту',
      timeoff: 'Демалыс күні',
      timeoffDesc: 'Қысқа мерзімді болмау',
      supplies: 'Кеңсе заттары',
      suppliesDesc: 'Кеңсе тауарларын сұрау'
    },
    myRequests: {
      title: 'Менің өтінімдерім',
      description: 'Барлық өтінімдеріңізді қарау және басқару',
      filter: 'Сүзгі',
      all: 'Барлығы',
      pending: 'Күтілуде',
      approved: 'Мақұлданды',
      rejected: 'Қабылданбады',
      noRequests: 'Өтінімдер жоқ',
      noRequestsDesc: 'Сізде әлі ешқандай өтінім жоқ',
      status: 'Мәртебе',
      createdAt: 'Жасалды',
      viewDetails: 'Толығырақ'
    },
    profile: {
      title: 'Профиль',
      personalInfo: 'Жеке ақпарат',
      name: 'Аты',
      email: 'Email',
      role: 'Рөл',
      department: 'Бөлім',
      phone: 'Телефон',
      settings: 'Баптаулар',
      language: 'Тіл',
      notifications: 'Хабарландырулар',
      changePassword: 'Құпия сөзді өзгерту'
    },
    login: {
      title: 'Жүйеге кіру',
      subtitle: 'Құжат айналымы жүйесі',
      email: 'Email',
      password: 'Құпия сөз',
      rememberMe: 'Мені есте сақта',
      forgotPassword: 'Құпия сөзді ұмыттыңыз ба?',
      login: 'Кіру',
      testAccounts: 'Тестілік аккаунттар',
      allPassword: 'Барлығының құпия сөзі: AAaa1234'
    },
    roles: {
      director: 'Директор',
      hr: 'HR Менеджері',
      accountant: 'Бухгалтер',
      housekeeper: 'Меншік иесі',
      security: 'Күзет',
      teacher: 'Мұғалім',
      academic_head: 'Оқу бөлімінің меңгерушісі',
      office_manager: 'Офис-менеджер',
      employee: 'Қызметкер'
    },
    forms: {
      initiator: 'Бастамашы',
      department: 'Бөлім',
      date: 'Күні',
      description: 'Сипаттама',
      attachments: 'Қосымшалар',
      comments: 'Пікірлер',
      addComment: 'Пікір қосу',
      approve: 'Мақұлдау',
      reject: 'Қабылдамау',
      submit: 'Жіберу',
      guestName: 'Қонақтың аты',
      guestCompany: 'Компания',
      visitDate: 'Келу күні',
      visitTime: 'Келу уақыты',
      visitPurpose: 'Келу мақсаты',
      roomNumber: 'Кабинет нөмірі',
      startDate: 'Басталу күні',
      endDate: 'Аяқталу күні',
      startTime: 'Басталу уақыты',
      endTime: 'Аяқталу уақыты',
      purpose: 'Мақсат',
      location: 'Орналасқан жері',
      urgency: 'Шұғылдық',
      low: 'Төмен',
      medium: 'Орташа',
      high: 'Жоғары',
      leaveType: 'Демалыс түрі',
      annual: 'Жылдық',
      sick: 'Ауру',
      unpaid: 'Төленбеген',
      amount: 'Сома',
      reason: 'Себеп',
      itemName: 'Тауар атауы',
      quantity: 'Саны',
      unitPrice: 'Бірлік бағасы',
      totalPrice: 'Жалпы құны',
      supplier: 'Жабдықтаушы',
      inStock: 'Қоймада бар ма?',
      serviceName: 'Қызмет атауы',
      serviceProvider: 'Қызмет көрсетуші',
      serviceCost: 'Қызмет құны',
      contractorName: 'Мердігердің аты',
      contractPeriod: 'Шарт кезеңі',
      contractAmount: 'Шарт сомасы',
      workDescription: 'Жұмыстардың сипаттамасы',
      timeoffDate: 'Демалыс күні',
      timeoffReason: 'Демалыс себебі',
      suppliesItem: 'Атауы',
      suppliesQuantity: 'Саны'
    },
    requestDetail: {
      title: 'Өтінім мәліметтері',
      requestId: 'Өтінім ID',
      status: 'Мәртебе',
      type: 'Түрі',
      createdAt: 'Жасалды',
      updatedAt: 'Жаңартылды',
      initiator: 'Бастамашы',
      approvalRoute: 'Келісу бағыты',
      history: 'Тарих',
      yourAction: 'Сіздің әрекетіңіз',
      actionRequired: 'Әрекет қажет',
      waitingFor: 'Күту',
      comment: 'Пікір',
      addComment: 'Пікір қосу (міндетті емес)',
      approve: 'Мақұлдау',
      reject: 'Қабылдамау',
      inStock: 'Қоймада бар',
      notInStock: 'Қоймада жоқ'
    },
    status: {
      pending: 'Күтілуде',
      approved: 'Мақұлданды',
      rejected: 'Қабылданбады',
      completed: 'Аяқталды',
      in_progress: 'Процесте',
      waiting: 'Күту'
    }
  },
  en: {
    common: {
      back: 'Back',
      submit: 'Submit',
      cancel: 'Cancel',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      search: 'Search',
      filter: 'Filter',
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      yes: 'Yes',
      no: 'No',
      approve: 'Approve',
      reject: 'Reject',
      pending: 'Pending',
      approved: 'Approved',
      rejected: 'Rejected',
      completed: 'Completed',
      inStock: 'In Stock',
      notInStock: 'Not in Stock'
    },
    header: {
      title: 'Spectrum International School',
      subtitle: 'Document Management System',
      logout: 'Logout',
      profile: 'Profile'
    },
    navigation: {
      home: 'Home',
      newRequest: 'New Request',
      myRequests: 'My Requests',
      profile: 'Profile'
    },
    home: {
      welcome: 'Welcome',
      description: 'Internal School Process Management',
      quickActions: 'Quick Actions',
      createRequest: 'Create Request',
      createRequestDesc: 'Start a new request',
      viewRequests: 'View Requests',
      viewRequestsDesc: 'View all your requests',
      recentActivity: 'Recent Activity',
      noActivity: 'No recent activity',
      statistics: 'Statistics',
      totalRequests: 'Total Requests',
      pendingRequests: 'Pending',
      approvedRequests: 'Approved',
      rejectedRequests: 'Rejected'
    },
    newRequest: {
      title: 'Start Process',
      description: 'Select the type of request you want to create',
      accounting: 'Accounting',
      accountingDesc: 'Advance and salary certificates',
      accountingTitle: 'Accounting',
      accountingSubtitle: 'Select accounting request type'
    },
    requests: {
      guest: 'Invite Guest',
      guestDesc: 'Request for guest security pass',
      room: 'Request Room',
      roomDesc: 'Room booking',
      maintenance: 'Maintenance',
      maintenanceDesc: 'Administrative and maintenance requests',
      leave: 'HR – Leave',
      leaveDesc: 'Leave request',
      salaryReference: 'Salary Certificate',
      salaryReferenceDesc: 'Request accounting certificate',
      advance: 'Advance Request',
      advanceDesc: 'Salary advance request',
      purchase: 'Purchase Payment',
      purchaseDesc: 'Product purchase request',
      service: 'Service Payment',
      serviceDesc: 'Service payment request',
      contract: 'Civil Contract',
      contractDesc: 'External contractor engagement',
      timeoff: 'Time Off',
      timeoffDesc: 'Short-term absence',
      supplies: 'Office Supplies',
      suppliesDesc: 'Office supplies request'
    },
    myRequests: {
      title: 'My Requests',
      description: 'View and manage all your requests',
      filter: 'Filter',
      all: 'All',
      pending: 'Pending',
      approved: 'Approved',
      rejected: 'Rejected',
      noRequests: 'No Requests',
      noRequestsDesc: 'You have no requests yet',
      status: 'Status',
      createdAt: 'Created',
      viewDetails: 'View Details'
    },
    profile: {
      title: 'Profile',
      personalInfo: 'Personal Information',
      name: 'Name',
      email: 'Email',
      role: 'Role',
      department: 'Department',
      phone: 'Phone',
      settings: 'Settings',
      language: 'Language',
      notifications: 'Notifications',
      changePassword: 'Change Password'
    },
    login: {
      title: 'System Login',
      subtitle: 'Document Management System',
      email: 'Email',
      password: 'Password',
      rememberMe: 'Remember Me',
      forgotPassword: 'Forgot Password?',
      login: 'Login',
      testAccounts: 'Test Accounts',
      allPassword: 'Password for all: AAaa1234'
    },
    roles: {
      director: 'Director',
      hr: 'HR Manager',
      accountant: 'Accountant',
      housekeeper: 'Housekeeper',
      security: 'Security',
      teacher: 'Teacher',
      academic_head: 'Academic Head',
      office_manager: 'Office Manager',
      employee: 'Employee'
    },
    forms: {
      initiator: 'Initiator',
      department: 'Department',
      date: 'Date',
      description: 'Description',
      attachments: 'Attachments',
      comments: 'Comments',
      addComment: 'Add Comment',
      approve: 'Approve',
      reject: 'Reject',
      submit: 'Submit',
      guestName: 'Guest Name',
      guestCompany: 'Company',
      visitDate: 'Visit Date',
      visitTime: 'Visit Time',
      visitPurpose: 'Visit Purpose',
      roomNumber: 'Room Number',
      startDate: 'Start Date',
      endDate: 'End Date',
      startTime: 'Start Time',
      endTime: 'End Time',
      purpose: 'Purpose',
      location: 'Location',
      urgency: 'Urgency',
      low: 'Low',
      medium: 'Medium',
      high: 'High',
      leaveType: 'Leave Type',
      annual: 'Annual',
      sick: 'Sick',
      unpaid: 'Unpaid',
      amount: 'Amount',
      reason: 'Reason',
      itemName: 'Item Name',
      quantity: 'Quantity',
      unitPrice: 'Unit Price',
      totalPrice: 'Total Price',
      supplier: 'Supplier',
      inStock: 'In Stock?',
      serviceName: 'Service Name',
      serviceProvider: 'Service Provider',
      serviceCost: 'Service Cost',
      contractorName: 'Contractor Name',
      contractPeriod: 'Contract Period',
      contractAmount: 'Contract Amount',
      workDescription: 'Work Description',
      timeoffDate: 'Time Off Date',
      timeoffReason: 'Time Off Reason',
      suppliesItem: 'Item Name',
      suppliesQuantity: 'Quantity'
    },
    requestDetail: {
      title: 'Request Details',
      requestId: 'Request ID',
      status: 'Status',
      type: 'Type',
      createdAt: 'Created',
      updatedAt: 'Updated',
      initiator: 'Initiator',
      approvalRoute: 'Approval Route',
      history: 'History',
      yourAction: 'Your Action',
      actionRequired: 'Action Required',
      waitingFor: 'Waiting',
      comment: 'Comment',
      addComment: 'Add Comment (optional)',
      approve: 'Approve',
      reject: 'Reject',
      inStock: 'In Stock',
      notInStock: 'Not in Stock'
    },
    status: {
      pending: 'Pending',
      approved: 'Approved',
      rejected: 'Rejected',
      completed: 'Completed',
      in_progress: 'In Progress',
      waiting: 'Waiting'
    }
  }
};
