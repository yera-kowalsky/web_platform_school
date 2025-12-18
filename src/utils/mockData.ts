import { Request } from '../App';

// Mock requests для демонстрации статистики
export const mockRequests: Request[] = [
  // АХО заявки
  {
    id: '101',
    type: 'АХО',
    date: '2025-12-10',
    status: 'completed',
    details: { service: 'Электрик', location: 'Кабинет 205' },
    approvalHistory: []
  },
  {
    id: '102',
    type: 'Канцтовары',
    date: '2025-12-11',
    status: 'pending',
    details: {},
    approvalHistory: []
  },
  {
    id: '103',
    type: 'АХО',
    date: '2025-12-12',
    status: 'completed',
    details: { service: 'Сантехник', location: 'Туалет 2 этаж' },
    approvalHistory: []
  },
  
  // Бухгалтерия
  {
    id: '104',
    type: 'Аванс',
    date: '2025-12-09',
    status: 'completed',
    details: {},
    approvalHistory: []
  },
  {
    id: '105',
    type: 'Справка о зарплате',
    date: '2025-12-11',
    status: 'completed',
    details: {},
    approvalHistory: []
  },
  {
    id: '106',
    type: 'Оплата за товар',
    date: '2025-12-12',
    status: 'pending',
    details: {},
    approvalHistory: []
  },
  {
    id: '107',
    type: 'Аванс',
    date: '2025-12-13',
    status: 'pending',
    details: {},
    approvalHistory: []
  },
  
  // HR заявки
  {
    id: '108',
    type: 'Отпуск',
    date: '2025-12-08',
    status: 'completed',
    details: {},
    approvalHistory: []
  },
  {
    id: '109',
    type: 'Отгул',
    date: '2025-12-10',
    status: 'completed',
    details: {},
    approvalHistory: []
  },
  {
    id: '110',
    type: 'Отпуск',
    date: '2025-12-12',
    status: 'pending',
    details: {},
    approvalHistory: []
  },
  {
    id: '111',
    type: 'Договор ГПХ',
    date: '2025-12-13',
    status: 'approved',
    details: {},
    approvalHistory: []
  },
  
  // IT заявки
  {
    id: '112',
    type: 'IT-поддержка',
    date: '2025-12-11',
    status: 'completed',
    details: { problems: ['Проблема с компьютером'], description: 'Не включается' },
    approvalHistory: []
  },
  {
    id: '113',
    type: 'IT-поддержка',
    date: '2025-12-12',
    status: 'pending',
    details: { problems: ['Принтер'], description: 'Не печатает' },
    approvalHistory: []
  },
  {
    id: '114',
    type: 'IT-поддержка',
    date: '2025-12-13',
    status: 'completed',
    details: { problems: ['Проблема с интернетом'], description: 'Нет подключения' },
    approvalHistory: []
  },
  
  // Старые заявки для недели
  {
    id: '115',
    type: 'АХО',
    date: '2025-12-07',
    status: 'completed',
    details: {},
    approvalHistory: []
  },
  {
    id: '116',
    type: 'Аванс',
    date: '2025-12-08',
    status: 'completed',
    details: {},
    approvalHistory: []
  },
  {
    id: '117',
    type: 'Отпуск',
    date: '2025-12-06',
    status: 'completed',
    details: {},
    approvalHistory: []
  },
  {
    id: '118',
    type: 'IT-поддержка',
    date: '2025-12-09',
    status: 'completed',
    details: {},
    approvalHistory: []
  }
];
