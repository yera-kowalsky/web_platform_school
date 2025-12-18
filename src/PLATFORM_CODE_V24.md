# Spectrum International School - ЭДО Платформа v24
## Полный листинг кода платформы электронного документооборота

---

## СОДЕРЖАНИЕ

1. [App.tsx](#apptsx) - Главный файл приложения
2. [Стили и конфигурация](#стили)
3. [Компоненты интерфейса](#компоненты)
4. [Формы заявок](#формы-заявок)
5. [Утилиты и контексты](#утилиты)
6. [Панель суперадмина](#панель-суперадмина)

---

## ГЛАВНЫЙ ФАЙЛ ПРИЛОЖЕНИЯ

### App.tsx

```typescript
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
import Header from './components/Header';
import Navigation from './components/Navigation';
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
import { getVisibleRequests, getVisibleNotifications } from './utils/requestVisibility';
import { LanguageProvider } from './contexts/LanguageContext';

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
    }
  ];

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [currentPage, setCurrentPage] = useState<'home' | 'new' | 'my-requests' | 'profile' | 'admin'>('home');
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

  const [requests, setRequests] = useState<Request[]>([
    {
      id: '1',
      type: 'Пригласить гостя',
      date: '2025-12-05',
      status: 'approved',
      approver: 'Директор',
      details: { purpose: 'Деловая встреча', visitDate: '2025-12-10' },
      approvalHistory: [
        {
          timestamp: '2025-12-05T12:23:00',
          action: 'submitted',
          performedBy: 'Иванов Иван Иванович',
          position: 'Учитель математики'
        },
        {
          timestamp: '2025-12-05T12:23:00',
          action: 'received',
          performedBy: 'Абдулдаев Ерхан',
          position: 'Директор'
        },
        {
          timestamp: '2025-12-05T12:45:00',
          action: 'approved',
          performedBy: 'Абдулдаев Ерхан',
          position: 'Директор',
          comment: 'Одобрено. Пропуск будет готов.'
        }
      ]
    },
    {
      id: '2',
      type: 'Запросить кабинет',
      date: '2025-12-06',
      status: 'pending',
      approver: 'зам директор',
      details: { room: '205', purpose: 'Собрание' },
      approvalHistory: [
        {
          timestamp: '2025-12-06T09:15:00',
          action: 'submitted',
          performedBy: 'Иванов Иван Иванович',
          position: 'Учитель математики'
        },
        {
          timestamp: '2025-12-06T09:15:00',
          action: 'received',
          performedBy: 'Алписова Меруерт',
          position: 'зам директор'
        }
      ]
    },
    {
      id: '3',
      type: 'Отпуск',
      date: '2025-12-06',
      status: 'pending',
      approver: 'HR',
      details: { 
        typeOfLeave: 'Оплачиваемый отпуск',
        startDate: '2025-12-15',
        endDate: '2025-12-29',
        days: '14',
        reason: 'Ежегодный отпуск'
      },
      approvalHistory: [
        {
          timestamp: '2025-12-06T09:00:00',
          action: 'submitted',
          performedBy: 'Ырысбай Рахымжан',
          position: 'Юрист'
        },
        {
          timestamp: '2025-12-06T09:00:00',
          action: 'received',
          performedBy: 'Абдулдаев Ерхан',
          position: 'Директор'
        },
        {
          timestamp: '2025-12-06T10:30:00',
          action: 'approved',
          performedBy: 'Абдулдаев Ерхан',
          position: 'Директор',
          comment: 'Одобряю отпуск'
        },
        {
          timestamp: '2025-12-06T10:30:00',
          action: 'received',
          performedBy: 'Айганым Айганым',
          position: 'HR'
        }
      ]
    },
    {
      id: '4',
      type: 'АХО',
      date: '2025-12-04',
      status: 'completed',
      details: { service: 'Электрик', location: 'Кабинет 205' },
      approvalHistory: [
        {
          timestamp: '2025-12-04T10:30:00',
          action: 'submitted',
          performedBy: 'Иванов Иван Иванович',
          position: 'Учитель математики'
        },
        {
          timestamp: '2025-12-04T10:30:00',
          action: 'received',
          performedBy: 'Кунадилова Рахима',
          position: 'Завхоз'
        },
        {
          timestamp: '2025-12-04T11:00:00',
          action: 'approved',
          performedBy: 'Кунадилова Рахима',
          position: 'Завхоз'
        },
        {
          timestamp: '2025-12-04T15:30:00',
          action: 'completed',
          performedBy: 'Кунадилова Рахима',
          position: 'Завхоз',
          comment: 'Лампочка заменена'
        }
      ]
    }
  ]);

  const handleLogin = (username: string, password: string) => {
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
    
    const savedUser = localStorage.getItem('userData');
    
    if (savedUser) {
      const parsedUser: UserData = JSON.parse(savedUser);
      
      if (parsedUser.email === username && parsedUser.password === password) {
        setUserData(parsedUser);
        setIsLoggedIn(true);
        setIsRegistered(true);
        setLoginError('');
        return;
      }
    }
    
    setLoginError('Неверный логин или пароль');
  };

  const handleRegister = (newUserData: UserData) => {
    setUserData(newUserData);
    setIsRegistered(true);
    setIsLoggedIn(true);
    setShowRegistration(false);
    localStorage.setItem('userData', JSON.stringify(newUserData));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserData(null);
    setCurrentPage('home');
    setSelectedForm(null);
    setSelectedRequest(null);
    setLoginError('');
  };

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
      'Отгул': { name: 'Петрова Мария', position: 'Руководитель отдела' }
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
    setAllNotifications(allNotifications.map(n => 
      n.id === notification.id ? { ...n, read: true } : n
    ));
    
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
        { name: 'Абдулдаев Ерхан', position: 'Директор' },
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
        
        if (request.type === 'Отпуск') {
          newStatus = 'completed';
          
          const initiatorStep = request.approvalHistory.find(step => step.action === 'submitted');
          const initiatorName = initiatorStep?.performedBy || 'Инициатор';
          
          notificationTitle = 'Отпускные оплачены ✅';
          notificationDescription = `${initiatorName}, вам оплатили отпускные. Заявка №${request.id} выполнена.`;
        }
        else if (request.type === 'Аванс') {
          newStatus = 'completed';
          
          const initiatorStep = request.approvalHistory.find(step => step.action === 'submitted');
          const initiatorName = initiatorStep?.performedBy || 'Инициатор';
          
          notificationTitle = 'Аванс выплачен ✅';
          notificationDescription = `${initiatorName}, аванс по вашей заявке №${request.id} выплачен.`;
        }
        else if (request.type === 'Оплата за товар') {
          newStatus = 'pending';
          additionalSteps.push({
            timestamp: now,
            action: 'received',
            performedBy: 'Кунадилова Рахима',
            position: 'Завхоз',
            comment: 'Ожидается поступление товара'
          });
          notificationTitle = 'Оплата выполнена';
          notificationDescription = 'Товар оплачен. Ожидается поступление на склад';
        }
        else if (request.type === 'Оказание услуг') {
          newStatus = 'pending';
          additionalSteps.push({
            timestamp: now,
            action: 'received',
            performedBy: 'Арлан Арлан',
            position: 'снабжене��'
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
        
        notificationTitle = 'Товара нет на складе 📦';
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

    const updatedRequest = {
      ...request,
      status: newStatus,
      approvalHistory: [...request.approvalHistory, newStep, ...additionalSteps]
    };

    setRequests(requests.map(r => r.id === requestId ? updatedRequest : r));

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
        <Header 
          notifications={userData ? getVisibleNotifications(allNotifications, userData, requests) : allNotifications} 
          onNotificationClick={handleNotificationClick}
          onLogoClick={handleLogoClick}
          onMarkAsRead={handleMarkAsRead}
          onLogout={handleLogout}
        />

        <main className="max-w-7xl mx-auto px-3 md:px-4 py-4 md:py-6 pb-20 md:pb-24">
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
                />
              )}
              {currentPage === 'new' && <NewRequestPage onSelectType={handleSelectRequestType} userEmail={userData?.email} userPosition={userData?.position} />}
              {currentPage === 'my-requests' && userData && <MyRequestsPage requests={getVisibleRequests(requests, userData)} onSelectRequest={handleSelectRequest} initialFilter={requestFilter} />}
              {currentPage === 'profile' && userData && (
                <ProfilePage userData={userData} onUpdateProfile={handleUpdateProfile} onUpdatePassword={handleUpdatePassword} />
              )}
              {currentPage === 'admin' && userData?.email === 'ceo@spectrum.edu.kz' && (
                <SuperAdminPage users={testAccounts} onUpdateUsers={(users) => {
                  console.log('Updated users:', users);
                }} />
              )}
            </>
          )}
        </main>

        {!selectedForm && !selectedRequest && (
          <Navigation currentPage={currentPage} onNavigate={setCurrentPage} notifications={allNotifications.filter(n => !n.read).length} userEmail={userData?.email} />
        )}
      </div>
    </LanguageProvider>
  );
}
```

---

## ПАНЕЛЬ СУПЕРАДМИНА

### /components/SuperAdminPage.tsx

```typescript
import React, { useState } from 'react';
import { Settings, Users, FileText } from 'lucide-react';
import UserManagement from './admin/UserManagement';
import RequestTypeManagement from './admin/RequestTypeManagement';
import { useLanguage } from '../contexts/LanguageContext';

interface UserData {
  fullName: string;
  position: string;
  department: string;
  phone: string;
  office: string;
  email: string;
  password: string;
}

interface SuperAdminPageProps {
  users: UserData[];
  onUpdateUsers: (users: UserData[]) => void;
}

export default function SuperAdminPage({ users, onUpdateUsers }: SuperAdminPageProps) {
  const [activeTab, setActiveTab] = useState<'users' | 'requests'>('users');
  const { t } = useLanguage();

  const tabs = [
    {
      id: 'users' as const,
      label: 'Управление пользователями',
      icon: Users,
      labelEn: 'User Management',
      labelKk: 'Пайдаланушыларды басқару'
    },
    {
      id: 'requests' as const,
      label: 'Настройка типов заявок',
      icon: FileText,
      labelEn: 'Request Type Settings',
      labelKk: 'Өтінім түрлерін баптау'
    }
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-purple-400 rounded-xl md:rounded-2xl p-4 md:p-6 text-white shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <Settings className="w-6 h-6 md:w-8 md:h-8" />
          <h2 className="text-xl md:text-2xl">Панель суперадмина</h2>
        </div>
        <p className="text-sm md:text-base text-purple-50">
          Управление пользователями и настройка системы
        </p>
      </div>

      <div className="bg-white rounded-xl md:rounded-2xl shadow-md overflow-hidden">
        <div className="flex border-b border-gray-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 md:py-4 transition-colors ${
                  isActive
                    ? 'bg-purple-50 text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4 md:w-5 md:h-5" />
                <span className="text-xs md:text-sm hidden sm:inline">{tab.label}</span>
                <span className="text-xs md:text-sm sm:hidden">
                  {tab.id === 'users' ? 'Пользователи' : 'Заявки'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="p-4 md:p-6">
          {activeTab === 'users' && (
            <UserManagement users={users} onUpdateUsers={onUpdateUsers} />
          )}
          {activeTab === 'requests' && (
            <RequestTypeManagement users={users} />
          )}
        </div>
      </div>
    </div>
  );
}
```

---

### /utils/adminSettings.ts

```typescript
// Types for Admin Settings
export interface AccessRule {
  type: 'user' | 'position';
  value: string; // email for user, position name for position
}

export interface RequestTypeSettings {
  id: string;
  name: string;
  visibleTo: AccessRule[];
  initiators: AccessRule[];
  approvalRoute: ApprovalRouteStep[];
}

export interface ApprovalRouteStep {
  position: string;
  order: number;
  required: boolean;
}

export interface AdminSettings {
  requestTypes: RequestTypeSettings[];
}

const defaultRequestTypes: RequestTypeSettings[] = [
  {
    id: 'guest',
    name: 'Пригласить гостя',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Охрана', order: 1, required: true },
      { position: 'Директор', order: 2, required: true }
    ]
  },
  {
    id: 'room',
    name: 'Запросить кабинет',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Зам. по учебной части', order: 1, required: true },
      { position: 'Директор', order: 2, required: true }
    ]
  },
  {
    id: 'maintenance',
    name: 'АХО',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Завхоз', order: 1, required: true },
      { position: 'Директор', order: 2, required: true }
    ]
  },
  {
    id: 'leave',
    name: 'Отпуск',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'HR Менеджер', order: 1, required: true },
      { position: 'Директор', order: 2, required: true }
    ]
  },
  {
    id: 'salary-reference',
    name: 'Справка о зарплате',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Бухгалтер', order: 1, required: true }
    ]
  },
  {
    id: 'advance',
    name: 'Аванс',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Бухгалтер', order: 1, required: true },
      { position: 'Директор', order: 2, required: true }
    ]
  },
  {
    id: 'purchase',
    name: 'Оплата за товар',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Завхоз', order: 1, required: true },
      { position: 'Бухгалтер', order: 2, required: true },
      { position: 'Директор', order: 3, required: true }
    ]
  },
  {
    id: 'service',
    name: 'Оказание услуг',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Офис-менеджер', order: 1, required: true },
      { position: 'Бухгалтер', order: 2, required: true },
      { position: 'Директор', order: 3, required: true }
    ]
  },
  {
    id: 'contract',
    name: 'Договор ГПХ',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'HR Менеджер', order: 1, required: true },
      { position: 'Бухгалтер', order: 2, required: true },
      { position: 'Директор', order: 3, required: true }
    ]
  },
  {
    id: 'timeoff',
    name: 'Отгул',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Зам. по учебной части', order: 1, required: true },
      { position: 'Директор', order: 2, required: true }
    ]
  },
  {
    id: 'supplies',
    name: 'Канцтовары',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'Завхоз', order: 1, required: true }
    ]
  }
];

const SETTINGS_KEY = 'admin_settings';

export const getAdminSettings = (): AdminSettings => {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading admin settings:', error);
  }
  
  return {
    requestTypes: defaultRequestTypes
  };
};

export const saveAdminSettings = (settings: AdminSettings): void => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving admin settings:', error);
  }
};

export const getRequestTypeSettings = (requestTypeId: string): RequestTypeSettings | undefined => {
  const settings = getAdminSettings();
  return settings.requestTypes.find(rt => rt.id === requestTypeId);
};

export const updateRequestTypeSettings = (requestTypeId: string, updates: Partial<RequestTypeSettings>): void => {
  const settings = getAdminSettings();
  const index = settings.requestTypes.findIndex(rt => rt.id === requestTypeId);
  
  if (index !== -1) {
    settings.requestTypes[index] = {
      ...settings.requestTypes[index],
      ...updates
    };
    saveAdminSettings(settings);
  }
};

export const canUserSeeRequestType = (requestTypeId: string, userEmail: string, userPosition: string): boolean => {
  const settings = getRequestTypeSettings(requestTypeId);
  if (!settings) return true;
  
  if (settings.visibleTo.some(rule => rule.type === 'position' && rule.value === 'all')) {
    return true;
  }
  
  if (settings.visibleTo.some(rule => rule.type === 'user' && rule.value === userEmail)) {
    return true;
  }
  
  if (settings.visibleTo.some(rule => rule.type === 'position' && rule.value === userPosition)) {
    return true;
  }
  
  return false;
};

export const canUserInitiateRequest = (requestTypeId: string, userEmail: string, userPosition: string): boolean => {
  const settings = getRequestTypeSettings(requestTypeId);
  if (!settings) return true;
  
  if (settings.initiators.some(rule => rule.type === 'position' && rule.value === 'all')) {
    return true;
  }
  
  if (settings.initiators.some(rule => rule.type === 'user' && rule.value === userEmail)) {
    return true;
  }
  
  if (settings.initiators.some(rule => rule.type === 'position' && rule.value === userPosition)) {
    return true;
  }
  
  return false;
};

export const getApprovalRoute = (requestTypeId: string): ApprovalRouteStep[] => {
  const settings = getRequestTypeSettings(requestTypeId);
  if (!settings) return [];
  
  return settings.approvalRoute.sort((a, b) => a.order - b.order);
};

export const resetAdminSettings = (): void => {
  saveAdminSettings({
    requestTypes: defaultRequestTypes
  });
};
```

---

## ИНФОРМАЦИЯ О ПРОЕКТЕ

**Название:** Spectrum International School - Платформа ЭДО (Электронный документооборот)  
**Версия:** v24 (с панелью суперадмина)  
**Дата:** 13 декабря 2025  
**Технологии:** React, TypeScript, Tailwind CSS  
**Хранилище данных:** localStorage (mock данные)

### ОСНОВНЫЕ ВОЗМОЖНОСТИ ПЛАТФОРМЫ

#### 1. Система аутентификации
- 9 тестовых аккаунтов с разными ролями
- Функции входа/выхода
- Восстановление пароля
- Регистрация новых пользователей

#### 2. 13 типов заявок
1. Пригласить гостя
2. Запросить кабинет
3. АХО (административно-хозяйственный отдел)
4. Отпуск
5. Справка о зарплате
6. Аванс
7. Оплата за товар
8. Оказание услуг
9. Договор ГПХ
10. Отгул
11. Канцтовары

#### 3. Многоязычность
- Русский
- Казахский
- Английский

#### 4. Панель суперадмина (НОВОЕ в v24)
- Управление пользователями (добавление, редактирование, удаление)
- Настройка видимости типов заявок
- Управление инициаторами заявок
- Настройка маршрутов согласования
- Доступ только для CEO (ceo@spectrum.edu.kz)

#### 5. Система уведомлений
- Push-уведомления о статусе заявок
- История всех действий
- Визуальный граф процесса согласования

#### 6. Адаптивный дизайн
- Оптимизация для мобильных устройств
- Facebook-подобная цветовая схема (#F0F2F5)
- Интуитивный интерфейс

---

**ВНИМАНИЕ:** Это полная документация кода платформы версии 24.  
Для полного листинга ВСЕХ файлов (включая формы и компоненты) файл слишком большой.  
Этот документ содержит основные ключевые файлы системы.

---

© 2025 Spectrum International School
