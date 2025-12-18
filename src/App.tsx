import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import ForgotPasswordPage from './components/ForgotPasswordPage';
import RegistrationPage from './components/RegistrationPage';
import HomePage from './components/HomePage';
import NewRequestPage from './components/NewRequestPage';
import MyRequestsPage from './components/MyRequestsPage';
import RequestDetailPage from './components/RequestDetailPage';
import ProfilePage from './components/ProfilePage';
import SuperAdminPage from './components/SuperAdminPage';
import CEODashboard from './components/CEODashboard';
import AnalyticsPage from './components/AnalyticsPage';
import AdminPanel from './components/AdminPanel';
import Header from './components/Header';
import Navigation from './components/Navigation';
import MobileTabBar from './components/MobileTabBar';
import InviteGuestForm from './components/forms/InviteGuestForm';
import RoomRequestForm from './components/forms/RoomRequestForm';
import MaintenanceForm from './components/forms/MaintenanceForm';
import HRLeaveForm from './components/forms/HRLeaveForm';
import SalaryReferenceForm from './components/forms/SalaryReferenceForm';
import AdvanceForm from './components/forms/AdvanceForm';
import PurchaseForm from './components/forms/PurchaseForm';
import ServiceForm from './components/forms/ServiceForm';
import ContractForm from './components/forms/ContractForm';
import TimeOffForm from './components/forms/TimeOffForm';
import SuppliesForm from './components/forms/SuppliesForm';
import ITSupportForm from './components/forms/ITSupportForm';
import { getVisibleRequests, getVisibleNotifications } from './utils/requestVisibility';
import { LanguageProvider } from './contexts/LanguageContext';
import { mockRequests } from './utils/mockData';

export interface ApprovalStep {
  timestamp: string;
  action: 'submitted' | 'received' | 'approved' | 'rejected' | 'completed';
  performedBy?: string;
  position?: string;
  comment?: string;
}

export interface Request {
  id: string;
  type: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  approver?: string;
  details: any;
  approvalHistory: ApprovalStep[];
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  category?: string;
}

interface UserData {
  fullName: string;
  position: string;
  department: string;
  phone: string;
  office: string;
  email: string;
  password: string;
}

interface Notification {
  id: number;
  type: 'approved' | 'pending' | 'completed' | 'rejected';
  title: string;
  description: string;
  time: string;
  requestId?: string;
  read: boolean;
}

export default function App() {
  // Предустановленные тестовые аккаунты
  const testAccounts = [
    {
      fullName: 'Ырысбай Рахымжан',
      position: 'Юрист',
      department: 'Юрист',
      phone: '8 747 612 28 86',
      office: '426',
      email: 'lawyer@spectrum.edu.kz',
      password: 'AAaa1234'
    },
    {
      fullName: 'Абдулдаев Ерхан',
      position: 'Директор',
      department: 'Директор',
      phone: '8 707 953 57 09',
      office: '218',
      email: 'ceo@spectrum.edu.kz',
      password: 'AAaa1234'
    },
    {
      fullName: 'Алписова Меруерт',
      position: 'зам директор',
      department: 'зам директор',
      phone: '8 702 136 21 92',
      office: '108',
      email: 'm.alpisova@spectrum.edu.kz',
      password: 'AAaa1234'
    },
    {
      fullName: 'Айганым Айганым',
      position: 'HR',
      department: 'HR',
      phone: '8 747 627 85 07',
      office: '110',
      email: 'hr.int@spectrum.edu.kz',
      password: 'AAaa1234'
    },
    {
      fullName: 'Кунадилова Рахима',
      position: 'Завхоз',
      department: 'Завхоз',
      phone: '8 777 273 81 38',
      office: '505',
      email: 'r.kunadilova@spectrum.edu.kz',
      password: 'AAaa1234'
    },
    {
      fullName: 'Арлан Арлан',
      position: 'снабженец',
      department: 'Завхоз',
      phone: '8 775 381 93 08',
      office: '427',
      email: 'maintenance_officer@spectrum.edu.kz',
      password: 'AAaa1234'
    },
    {
      fullName: 'Иванова Анна',
      position: 'Бухгалтер',
      department: 'Бухгалтерия',
      phone: '8 701 234 56 78',
      office: '301',
      email: 'accountant@spectrum.edu.kz',
      password: 'AAaa1234'
    },
    {
      fullName: 'Сидоров Сергей',
      position: 'Склад',
      department: 'Склад',
      phone: '8 702 345 67 89',
      office: '001',
      email: 'warehouse@spectrum.edu.kz',
      password: 'AAaa1234'
    },
    {
      fullName: 'Петрова Мария',
      position: 'Руководитель отдела',
      department: 'Образование',
      phone: '8 703 456 78 90',
      office: '205',
      email: 'head@spectrum.edu.kz',
      password: 'AAaa1234'
    },
    {
      fullName: 'Смирнов Алексей',
      position: 'IT Специалист',
      department: 'IT',
      phone: '8 701 111 22 33',
      office: '101',
      email: 'it@spectrum.edu.kz',
      password: 'AAaa1234'
    }
  ];

  // Helper: Проверка суперадмина (CEO или IT)
  const isSuperAdmin = (email: string) => {
    return email === 'ceo@spectrum.edu.kz' || email === 'it@spectrum.edu.kz';
  };

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [currentPage, setCurrentPage] = useState<'home' | 'new' | 'my-requests' | 'profile' | 'admin' | 'dashboard' | 'analytics'>('home');
  const [selectedForm, setSelectedForm] = useState<string | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
  const [requestFilter, setRequestFilter] = useState<'all' | 'pending' | 'approved' | 'rejected' | 'completed'>('all');
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);
  
  const [allNotifications, setAllNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'approved',
      title: 'Заявка на гостя одобрена',
      description: 'Ваша заявка на приглашение гостя была одобрена директором',
      time: '2 часа назад',
      requestId: '1',
      read: false
    },
    {
      id: 2,
      type: 'pending',
      title: 'Заявка на кабинет на рассмотрении',
      description: 'Ваша заявка на бронирование кабинета рассматривается завхозом',
      time: '5 часов назад',
      requestId: '2',
      read: false
    },
    {
      id: 3,
      type: 'completed',
      title: 'Заявка в АХО выполнена',
      description: 'Электрик устранил неполадку в кабинете 205',
      time: '1 день назад',
      requestId: '3',
      read: true
    }
  ]);

  const [requests, setRequests] = useState<Request[]>(mockRequests);

  const handleLogin = (username: string, password: string) => {
    // Сначала проверяем тестовые аккаунты
    const testAccount = testAccounts.find(
      account => account.email === username && account.password === password
    );
    
    if (testAccount) {
      setUserData(testAccount);
      setIsLoggedIn(true);
      setIsRegistered(true);
      setLoginError('');
      return;
    }
    
    // Проверяем, есть ли зарегистрированный пользователь в localStorage
    const savedUser = localStorage.getItem('userData');
    
    if (savedUser) {
      const parsedUser: UserData = JSON.parse(savedUser);
      
      // Проверяем, совпадают ли email и пароль
      if (parsedUser.email === username && parsedUser.password === password) {
        setUserData(parsedUser);
        setIsLoggedIn(true);
        setIsRegistered(true);
        setLoginError('');
        return;
      }
    }
    
    // Если ничего не подошло, показываем ошибку
    setLoginError('Неверный логин или пароль');
  };

  const handleRegister = (newUserData: UserData) => {
    setUserData(newUserData);
    setIsRegistered(true);
    setIsLoggedIn(true);
    setShowRegistration(false);
    // Сохраняем данные пользователя (в реальном приложении это будет на сервере)
    localStorage.setItem('userData', JSON.stringify(newUserData));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserData(null);
    setCurrentPage('home');
    setSelectedForm(null);
    setSelectedRequest(null);
    setLoginError('');
    // Не очищаем localStorage, чтобы можно было войти снова
  };

  // Функция для определения первого согласующего
  const getFirstApprover = (type: string): { name: string; position: string } => {
    const routes: { [key: string]: { name: string; position: string } } = {
      'Отпуск': { name: 'Петрова Мария', position: 'Руководитель отдела' },
      'Социальный отпуск': { name: 'Петрова Мария', position: 'Руководитель отдела' },
      'Пригласить гостя': { name: 'Абдулдаев Ерхан', position: 'Директор' },
      'Запросить кабинет': { name: 'Алписова Меруерт', position: 'зам директор' },
      'АХО': { name: 'Кунадилова Рахима', position: 'Завхоз' },
      'Канцтовары': { name: 'Кунадилова Рахима', position: 'Завхоз' },
      'Договор ГПХ': { name: 'Абдулдаев Ерхан', position: 'Директор' },
      'Оплата за товар': { name: 'Кунадилова Рахима', position: 'Завхоз' },
      'Оказание услуг': { name: 'Арлан Арлан', position: 'снабженец' },
      'Аванс': { name: 'Абдулдаев Ерхан', position: 'Директор' },
      'Справка с места работы': { name: 'Айганым Айганым', position: 'HR' },
      'Справка о зарплате': { name: 'Иванова Анна', position: 'Бухгалтер' },
      'Отгул': { name: 'Петова Мария', position: 'Руководитель отдела' },
      'IT Поддержка': { name: 'Смирнов Алексей', position: 'IT Специалист' }
    };
    return routes[type] || { name: 'Абдулдаев Ерхан', position: 'Директор' };
  };

  const handleSubmitRequest = (type: string, data: any) => {
    const now = new Date().toISOString();
    const firstApprover = getFirstApprover(type);
    
    const newRequest: Request = {
      id: Date.now().toString(),
      type,
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
      approver: firstApprover.position,
      details: data,
      approvalHistory: [
        {
          timestamp: now,
          action: 'submitted',
          performedBy: userData?.fullName || 'Иванов Иван Иванович',
          position: userData?.position || 'Учитель математики'
        },
        {
          timestamp: now,
          action: 'received',
          performedBy: firstApprover.name,
          position: firstApprover.position
        }
      ]
    };
    
    setRequests([newRequest, ...requests]);
    setAllNotifications([
      {
        id: allNotifications.length + 1,
        type: 'pending',
        title: `Заявка на ${type} на рассмотрении`,
        description: `Ваша заявка на ${type} передана: ${firstApprover.position}`,
        time: 'только что',
        requestId: newRequest.id,
        read: false
      },
      ...allNotifications
    ]);
    setSelectedForm(null);
    setCurrentPage('my-requests');
  };

  const handleSelectRequestType = (type: string) => {
    setSelectedForm(type);
  };

  const handleSelectRequest = (request: Request) => {
    setSelectedRequest(request);
  };

  const handleUpdateProfile = (updatedData: Omit<UserData, 'password'>) => {
    if (userData) {
      const newUserData = { ...userData, ...updatedData };
      setUserData(newUserData);
      localStorage.setItem('userData', JSON.stringify(newUserData));
    }
  };

  const handleUpdatePassword = (oldPassword: string, newPassword: string) => {
    if (userData && userData.password === oldPassword) {
      const newUserData = { ...userData, password: newPassword };
      setUserData(newUserData);
      localStorage.setItem('userData', JSON.stringify(newUserData));
    } else {
      alert('Неверный текущий пароль');
    }
  };

  const handleBack = () => {
    if (selectedRequest) {
      setSelectedRequest(null);
    } else if (selectedForm) {
      setSelectedForm(null);
    } else {
      setCurrentPage('home');
    }
  };

  const handleNotificationClick = (notification: Notification) => {
    // Mark notification as read
    setAllNotifications(allNotifications.map(n => 
      n.id === notification.id ? { ...n, read: true } : n
    ));
    
    // If notification has requestId, navigate to that request
    if (notification.requestId) {
      const request = requests.find(r => r.id === notification.requestId);
      if (request) {
        setSelectedRequest(request);
        setCurrentPage('my-requests');
      }
    }
  };

  const handleMarkAsRead = (id: number) => {
    setAllNotifications(allNotifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const handleViewActiveRequests = () => {
    setCurrentPage('my-requests');
    setRequestFilter('all');
  };

  const handleViewPendingRequests = () => {
    setCurrentPage('my-requests');
    setRequestFilter('pending');
  };

  const handleViewApprovedRequests = () => {
    setCurrentPage('my-requests');
    setRequestFilter('approved');
  };

  const handleNewRequest = () => {
    setCurrentPage('new');
  };

  const handleViewNotifications = () => {
    setShowNotificationPanel(true);
  };

  const handleLogoClick = () => {
    setCurrentPage('home');
    setSelectedRequest(null);
    setSelectedForm(null);
  };

  const handleViewStatistics = () => {
    setCurrentPage('dashboard');
  };

  const handleViewAnalytics = () => {
    setCurrentPage('analytics');
  };

  const handleViewAdmin = () => {
    setCurrentPage('admin');
  };

  // Функция для определения следующего согласующего в маршруте
  const getNextApprover = (requestType: string, currentPosition: string): { name: string; position: string } | null => {
    const routes: { [key: string]: { name: string; position: string }[] } = {
      'Отпуск': [
        { name: 'Петрова Мария', position: 'Руководитель отдела' },
        { name: 'Абдулдаев Ерхан', position: 'Директор' },
        { name: 'Айганым Айганым', position: 'HR' },
        { name: 'Иванова Анна', position: 'Бухгалтерия' }
      ],
      'Социальный отпуск': [
        { name: 'Петрова Мария', position: 'Руководитель отдела' },
        { name: 'Абдулдаев Ерхан', position: 'Директор' },
        { name: 'Айганым Айганым', position: 'HR' }
      ],
      'Договор ГПХ': [
        { name: 'Абдулдаев Ерхан', position: 'Директор' },
        { name: 'Ырысбай Рахымжан', position: 'Юрист' }
      ],
      'Оплата за товар': [
        { name: 'Абдулдаев Ерхан', position: 'Директор' },
        { name: 'Арлан Арлан', position: 'снабженец' },
        { name: 'Ырысбай Рахымжан', position: 'Юрист' }
      ],
      'Оказание услуг': [
        { name: 'Аб��улдаев Ерхан', position: 'Директор' },
        { name: 'Арлан Арлан', position: 'снабженец' },
        { name: 'Ырысбай Рахымжан', position: 'Юрист' }
      ],
      'Канцтовары': [
        { name: 'Арлан Арлан', position: 'снабженец' },
        { name: 'Кунадилова Рахима', position: 'Завхоз' }
      ],
      'Аванс': [
        { name: 'Абдулдаев Ерхан', position: 'Директор' },
        { name: 'Иванова Анна', position: 'Бухгалтерия' }
      ]
    };

    const route = routes[requestType];
    if (!route) return null;

    const currentIndex = route.findIndex(r => r.position === currentPosition);
    if (currentIndex === -1 || currentIndex === route.length - 1) return null;

    return route[currentIndex + 1];
  };

  const handleRequestAction = (requestId: string, action: string, comment: string, attachments?: File[]) => {
    const now = new Date().toISOString();
    const request = requests.find(r => r.id === requestId);
    
    if (!request || !userData) return;

    // Создаем новый шаг в истории согласования
    let newStep: ApprovalStep;
    let additionalSteps: ApprovalStep[] = [];
    let newStatus: 'pending' | 'approved' | 'rejected' | 'completed' = request.status;
    let notificationTitle = '';
    let notificationDescription = '';

    switch (action) {
      case 'approve':
        newStep = {
          timestamp: now,
          action: 'approved',
          performedBy: userData.fullName,
          position: userData.position,
          comment: comment || undefined
        };
        
        // Проверяем, есть ли следующий согласующий
        const nextApprover = getNextApprover(request.type, userData.position);
        if (nextApprover) {
          newStatus = 'pending';
          additionalSteps.push({
            timestamp: now,
            action: 'received',
            performedBy: nextApprover.name,
            position: nextApprover.position
          });
          notificationTitle = `Заявка "${request.type}" одобрена и передана далее`;
          notificationDescription = `${userData.position} ${userData.fullName} одобрил заявку. Передано: ${nextApprover.position}`;
        } else {
          newStatus = 'completed';
          notificationTitle = `Заявка "${request.type}" одобрена`;
          notificationDescription = `${userData.position} ${userData.fullName} одобрил вашу заявку`;
        }
        break;

      case 'reject':
        newStep = {
          timestamp: now,
          action: 'rejected',
          performedBy: userData.fullName,
          position: userData.position,
          comment
        };
        newStatus = 'rejected';
        notificationTitle = `Заявка "${request.type}" отклонена`;
        notificationDescription = `${userData.position} ${userData.fullName} отклонил вашу заявку`;
        break;

      case 'completed':
        newStep = {
          timestamp: now,
          action: 'completed',
          performedBy: userData.fullName,
          position: userData.position,
          comment: comment || undefined
        };
        
        // Специальная логика для HR при оформлении отпуска
        if (userData.position === 'HR' && request.type === 'Отпуск') {
          const nextApprover = getNextApprover(request.type, userData.position);
          if (nextApprover) {
            newStatus = 'pending';
            additionalSteps.push({
              timestamp: now,
              action: 'received',
              performedBy: nextApprover.name,
              position: nextApprover.position
            });
            notificationTitle = 'Приказ готов';
            notificationDescription = 'Пожалуйста, подойдите в отдел кадров для подписания приказа. Заявка передана в бухгалтерию';
          } else {
            newStatus = 'completed';
            notificationTitle = 'Приказ готов';
            notificationDescription = 'Пожалуйста, подойдите в отдел кадров для подписания приказа';
          }
        } else {
          newStatus = 'completed';
          notificationTitle = `Заявка "${request.type}" выполнена`;
          notificationDescription = `${userData.position} ${userData.fullName} выполнил вашу заявку`;
        }
        break;

      case 'send_back':
        newStep = {
          timestamp: now,
          action: 'received',
          performedBy: userData.fullName,
          position: userData.position,
          comment
        };
        newStatus = 'pending';
        notificationTitle = `Заявка "${request.type}" отправлена на доработку`;
        notificationDescription = `${userData.position} ${userData.fullName} отправил заявку на доработку`;
        break;

      case 'send_to_lawyer':
        newStep = {
          timestamp: now,
          action: 'received',
          performedBy: 'Юрист',
          position: 'Юрист',
          comment: comment || 'Заявка передана юристу для проверки'
        };
        newStatus = 'pending';
        notificationTitle = `Заявка "${request.type}" передана юристу`;
        notificationDescription = `Ваша заявка передана на юридическую проверку`;
        break;

      case 'send_to_maintenance':
        newStep = {
          timestamp: now,
          action: 'received',
          performedBy: 'Завхоз',
          position: 'Завхоз',
          comment: comment || 'Заявка передана завхозу'
        };
        newStatus = 'pending';
        notificationTitle = `Заявка "${request.type}" передана завхозу`;
        notificationDescription = `Ваша заявка передана завхозу`;
        break;

      case 'goods_arrived':
        newStep = {
          timestamp: now,
          action: 'completed',
          performedBy: userData.fullName,
          position: userData.position,
          comment: 'Товар поступил на склад'
        };
        newStatus = 'completed';
        notificationTitle = 'Товар поступил';
        notificationDescription = 'Ваш товар можно забрать на складе';
        break;

      case 'paid':
        newStep = {
          timestamp: now,
          action: 'completed',
          performedBy: userData.fullName,
          position: userData.position,
          comment: 'Оплачено'
        };
        
        // Для отпусков - завершаем и отправляем уведомление инициатору
        if (request.type === 'Отпуск') {
          newStatus = 'completed';
          
          // Находим инициатора
          const initiatorStep = request.approvalHistory.find(step => step.action === 'submitted');
          const initiatorName = initiatorStep?.performedBy || 'Инициатор';
          
          notificationTitle = 'Отпускные оплачены ✅';
          notificationDescription = `${initiatorName}, вам оплатили отпускные. Заявка №${request.id} выполнена.`;
        }
        // Для аванса - завершаем
        else if (request.type === 'Аванс') {
          newStatus = 'completed';
          
          const initiatorStep = request.approvalHistory.find(step => step.action === 'submitted');
          const initiatorName = initiatorStep?.performedBy || 'Инициатор';
          
          notificationTitle = 'Аванс выплачен ✅';
          notificationDescription = `${initiatorName}, аванс по вашей заявке №${request.id} выплачен.`;
        }
        // Для оплаты товара - передаем завхозу для подтверждения поступления
        else if (request.type === 'Оплата за товар') {
          newStatus = 'pending';
          additionalSteps.push({
            timestamp: now,
            action: 'received',
            performedBy: 'Кунадилова Рахима',
            position: 'Завхоз',
            comment: 'Ожидается поступление тоара'
          });
          notificationTitle = 'Оплата выполнена';
          notificationDescription = 'Товар оплачен. Ожиается поступление на склад';
        }
        // Для услуг - передаем снабженцу
        else if (request.type === 'Оказание услуг') {
          newStatus = 'pending';
          additionalSteps.push({
            timestamp: now,
            action: 'received',
            performedBy: 'Арлан Арлан',
            position: 'снабженец'
          });
          notificationTitle = 'Оплата выполнена';
          notificationDescription = 'Снабженец получил уведомление об оплате';
        }
        break;

      case 'in_stock':
        newStep = {
          timestamp: now,
          action: 'completed',
          performedBy: userData.fullName,
          position: userData.position,
          comment: 'Есть на складе. Товар будет доставлен'
        };
        // Завершаем заявку - товар доставят инициатору
        newStatus = 'completed';
        
        const initiatorStep1 = request.approvalHistory.find(step => step.action === 'submitted');
        const initiatorName1 = initiatorStep1?.performedBy || 'Инициатор';
        
        notificationTitle = 'Товар есть на складе ✅';
        notificationDescription = `${initiatorName1}, вам привезут товар. Заявка выполнена.`;
        break;

      case 'out_of_stock':
        newStep = {
          timestamp: now,
          action: 'approved',
          performedBy: userData.fullName,
          position: userData.position,
          comment: 'Нет на складе'
        };
        // Передаем снабженцу для закупки
        newStatus = 'pending';
        additionalSteps.push({
          timestamp: now,
          action: 'received',
          performedBy: 'Арлан Арлан',
          position: 'снабженец',
          comment: 'Товара нет на складе. Передано снабженцу для закупки'
        });
        
        const initiatorStep2 = request.approvalHistory.find(step => step.action === 'submitted');
        const initiatorName2 = initiatorStep2?.performedBy || 'Инициатор';
        
        notificationTitle = 'Товара нет а складе 📦';
        notificationDescription = `${initiatorName2}, товара на складе нет. Заявка передана в отдел снабжения для закупки.`;
        break;

      case 'send_to_director':
        newStep = {
          timestamp: now,
          action: 'received',
          performedBy: 'Абдулдаев Ерхан',
          position: 'Директор',
          comment: comment || 'Счет прикреплен. Передано директору на одобрение'
        };
        newStatus = 'pending';
        notificationTitle = 'Заявка передана директору';
        notificationDescription = 'Снабженец прикрепил счет и передал заявку директору';
        break;

      case 'service_completed':
        newStep = {
          timestamp: now,
          action: 'completed',
          performedBy: userData.fullName,
          position: userData.position,
          comment: 'Услуга выполнена'
        };
        newStatus = 'completed';
        notificationTitle = 'Услуга выполнена';
        notificationDescription = 'Услуга по вашей заявке была успешно оказана';
        break;

      default:
        return;
    }

    // Обновляем заявку
    const updatedRequest = {
      ...request,
      status: newStatus,
      approvalHistory: [...request.approvalHistory, newStep, ...additionalSteps]
    };

    setRequests(requests.map(r => r.id === requestId ? updatedRequest : r));

    // Добавляем уведомление
    setAllNotifications([
      {
        id: allNotifications.length + 1,
        type: newStatus === 'approved' ? 'approved' : 
              newStatus === 'rejected' ? 'rejected' : 
              newStatus === 'completed' ? 'completed' : 'pending',
        title: notificationTitle,
        description: notificationDescription,
        time: 'только что',
        requestId: request.id,
        read: false
      },
      ...allNotifications
    ]);

    // Обновляем выбранную заявку, если она открыта
    if (selectedRequest?.id === requestId) {
      setSelectedRequest(updatedRequest);
    }
  };

  if (!isLoggedIn) {
    if (showRegistration) {
      return <RegistrationPage onRegister={handleRegister} />;
    }
    if (showForgotPassword) {
      return <ForgotPasswordPage onBack={() => setShowForgotPassword(false)} />;
    }
    return <LoginPage 
      onLogin={handleLogin} 
      onForgotPassword={() => setShowForgotPassword(true)}
      onRegister={() => setShowRegistration(true)}
      error={loginError}
    />;
  }

  if (!isRegistered) {
    return <RegistrationPage onRegister={handleRegister} />;
  }

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#F0F2F5]">
        {/* Header */}
        <Header 
          notifications={userData ? getVisibleNotifications(allNotifications, userData, requests) : allNotifications} 
          onNotificationClick={handleNotificationClick}
          onLogoClick={handleLogoClick}
          onMarkAsRead={handleMarkAsRead}
          onLogout={handleLogout}
          userName={userData?.fullName || ''}
          userPosition={userData?.position || ''}
          userEmail={userData?.email || ''}
          onViewDashboard={userData?.email && isSuperAdmin(userData.email) ? handleViewStatistics : undefined}
          onViewAnalytics={userData?.email && isSuperAdmin(userData.email) ? handleViewAnalytics : undefined}
          onViewProfile={() => setCurrentPage('profile')}
          onViewMyRequests={() => setCurrentPage('my-requests')}
          onViewAdmin={userData?.email && isSuperAdmin(userData.email) ? handleViewAdmin : undefined}
        />

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-3 md:px-4 py-4 md:py-6 pb-mobile-nav">{}
          {selectedRequest ? (
            <RequestDetailPage 
              request={selectedRequest} 
              onBack={handleBack} 
              userRole={userData?.position || ''}
              onRequestAction={handleRequestAction}
            />
          ) : selectedForm ? (
            <>
              {selectedForm === 'guest' && <InviteGuestForm userData={userData} onSubmit={(data) => handleSubmitRequest('Пригласить гостя', data)} onCancel={handleBack} />}
              {selectedForm === 'room' && <RoomRequestForm userData={userData} onSubmit={(data) => handleSubmitRequest('Запросить кабинет', data)} onCancel={handleBack} />}
              {selectedForm === 'maintenance' && <MaintenanceForm userData={userData} onSubmit={(data) => handleSubmitRequest('АХО', data)} onCancel={handleBack} />}
              {selectedForm === 'leave' && <HRLeaveForm userData={userData} onSubmit={(data) => handleSubmitRequest('Отпуск', data)} onCancel={handleBack} />}
              {selectedForm === 'salary-reference' && <SalaryReferenceForm userData={userData} onSubmit={(data) => handleSubmitRequest('Справка о зарплате', data)} onCancel={handleBack} />}
              {selectedForm === 'advance' && <AdvanceForm userData={userData} onSubmit={(data) => handleSubmitRequest('Аванс', data)} onCancel={handleBack} />}
              {selectedForm === 'purchase' && <PurchaseForm userData={userData} onSubmit={(data) => handleSubmitRequest('Оплата за товар', data)} onCancel={handleBack} />}
              {selectedForm === 'service' && <ServiceForm userData={userData} onSubmit={(data) => handleSubmitRequest('Оказание услуг', data)} onCancel={handleBack} />}
              {selectedForm === 'contract' && <ContractForm userData={userData} onSubmit={(data) => handleSubmitRequest('Договор ГПХ', data)} onCancel={handleBack} />}
              {selectedForm === 'timeoff' && <TimeOffForm userData={userData} onSubmit={(data) => handleSubmitRequest('Отгул', data)} onCancel={handleBack} />}
              {selectedForm === 'supplies' && <SuppliesForm userData={userData} onSubmit={(data) => handleSubmitRequest('Канцтовары', data)} onCancel={handleBack} />}
              {selectedForm === 'it-support' && <ITSupportForm userData={userData} onSubmit={(data) => handleSubmitRequest('IT Поддержка', data)} onCancel={handleBack} />}
            </>
          ) : (
            <>
              {currentPage === 'home' && (
                <HomePage 
                  notifications={userData ? getVisibleNotifications(allNotifications, userData, requests).filter(n => !n.read).length : 0}
                  onViewActiveRequests={handleViewActiveRequests}
                  onViewPendingRequests={handleViewPendingRequests}
                  onViewApprovedRequests={handleViewApprovedRequests}
                  onNewRequest={handleNewRequest}
                  onViewNotifications={handleViewNotifications}
                  onNotificationClick={handleNotificationClick}
                  recentNotifications={userData ? getVisibleNotifications(allNotifications, userData, requests) : []}
                  userEmail={userData?.email}
                  onViewStatistics={handleViewStatistics}
                />
              )}
              {currentPage === 'new' && <NewRequestPage onSelectType={handleSelectRequestType} userEmail={userData?.email} userPosition={userData?.position} />}
              {currentPage === 'my-requests' && userData && <MyRequestsPage requests={getVisibleRequests(requests, userData)} onSelectRequest={handleSelectRequest} initialFilter={requestFilter} />}
              {currentPage === 'profile' && userData && (
                <ProfilePage userData={userData} onUpdateProfile={handleUpdateProfile} onUpdatePassword={handleUpdatePassword} />
              )}
              {currentPage === 'admin' && userData?.email && isSuperAdmin(userData.email) && (
                <AdminPanel />
              )}
              {currentPage === 'dashboard' && userData?.email && isSuperAdmin(userData.email) && (
                <CEODashboard requests={requests} />
              )}
              {currentPage === 'analytics' && userData?.email && isSuperAdmin(userData.email) && (
                <AnalyticsPage requests={requests} />
              )}
            </>
          )}
        </main>

        {/* Mobile Tab Bar */}
        <MobileTabBar
          currentPage={currentPage}
          onNavigate={(page) => {
            setCurrentPage(page);
            setSelectedRequest(null);
            setSelectedForm(null);
          }}
          unreadCount={userData ? getVisibleNotifications(allNotifications, userData, requests).filter(n => !n.read).length : 0}
          isSuperAdmin={userData?.email ? isSuperAdmin(userData.email) : false}
        />
      </div>
    </LanguageProvider>
  );
}