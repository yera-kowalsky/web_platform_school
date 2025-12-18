// Утилиты для определения видимости заявок

import { Request } from '../App';

interface UserData {
  fullName: string;
  position: string;
  department: string;
  phone: string;
  office: string;
  email: string;
}

// Проверяет, должна ли заявка быть видна пользователю
export function isRequestVisibleToUser(request: Request, userData: UserData): boolean {
  if (!userData) return false;

  // 1. Пользователь является инициатором заявки
  const isInitiator = request.approvalHistory.some(
    step => step.action === 'submitted' && step.performedBy === userData.fullName
  );
  if (isInitiator) return true;

  // 2. Заявка назначена на должность пользователя (текущий согласующий)
  const lastReceivedStep = [...request.approvalHistory]
    .reverse()
    .find(step => step.action === 'received');
  
  if (lastReceivedStep && lastReceivedStep.position === userData.position) {
    // Проверяем, что заявка еще не завершена этим пользователем
    const userApprovedOrRejected = request.approvalHistory.some(
      step => step.performedBy === userData.fullName && 
              (step.action === 'approved' || step.action === 'rejected' || step.action === 'completed')
    );
    
    if (!userApprovedOrRejected && request.status !== 'completed' && request.status !== 'rejected') {
      return true;
    }
  }

  // 3. Пользователь уже работал с заявкой (участвовал в согласовании)
  const hasParticipated = request.approvalHistory.some(
    step => step.performedBy === userData.fullName && 
            step.action !== 'submitted' &&
            step.action !== 'received'
  );
  if (hasParticipated) return true;

  // 4. Специальные случаи для определенных ролей

  // Директор видит уведомления по отгулам (даже если не согласует)
  if (userData.position === 'Директор' && request.type === 'Отгул') {
    const departmentHeadActed = request.approvalHistory.some(
      step => step.position === 'Руководитель отдела' && 
              (step.action === 'approved' || step.action === 'rejected')
    );
    if (departmentHeadActed) return true;
  }

  // Кадры и Бухгалтерия получают уведомления по ГПХ договорам
  if (request.type === 'Договор ГПХ') {
    const lawyerCompleted = request.approvalHistory.some(
      step => step.position === 'Юрист' && step.action === 'completed'
    );
    
    if (lawyerCompleted && (userData.position === 'HR' || userData.position === 'Бухгалтер')) {
      return true;
    }
  }

  return false;
}

// Проверяет, должно ли уведомление быть видно пользователю
export function isNotificationVisibleToUser(
  notification: any, 
  userData: UserData, 
  requests: Request[]
): boolean {
  if (!notification.requestId) return false;

  const request = requests.find(r => r.id === notification.requestId);
  if (!request) return false;

  return isRequestVisibleToUser(request, userData);
}

// Получает список заявок, видимых для пользователя
export function getVisibleRequests(requests: Request[], userData: UserData): Request[] {
  return requests.filter(request => isRequestVisibleToUser(request, userData));
}

// Получает список уведомлений, видимых для пользователя
export function getVisibleNotifications(
  notifications: any[], 
  userData: UserData, 
  requests: Request[]
): any[] {
  return notifications.filter(notification => 
    isNotificationVisibleToUser(notification, userData, requests)
  );
}

// Определяет, кому отправлять уведомление при действии с заявкой
export function getNotificationRecipients(
  request: Request, 
  action: string, 
  currentUserPosition: string
): { role: string; name: string; isInitiator?: boolean }[] {
  const recipients: { role: string; name: string; isInitiator?: boolean }[] = [];

  // Находим инициатора
  const initiatorStep = request.approvalHistory.find(step => step.action === 'submitted');
  if (initiatorStep) {
    recipients.push({
      role: 'initiator',
      name: initiatorStep.performedBy || '',
      isInitiator: true
    });
  }

  // Добавляем текущего согласующего (если заявка передается дальше)
  const lastReceivedStep = [...request.approvalHistory]
    .reverse()
    .find(step => step.action === 'received');
  
  if (lastReceivedStep && action !== 'reject') {
    recipients.push({
      role: lastReceivedStep.position || '',
      name: lastReceivedStep.performedBy || ''
    });
  }

  // Для отгулов - добавляем директора
  if (request.type === 'Отгул' && currentUserPosition === 'Руководитель отдела') {
    recipients.push({
      role: 'Директор',
      name: 'Абдулдаев Ерхан'
    });
  }

  // Для ГПХ - добавляем Кадры и Бухгалтерию при завершении юристом
  if (request.type === 'Договор ГПХ' && currentUserPosition === 'Юрист' && action === 'completed') {
    recipients.push(
      { role: 'HR', name: 'Айганым Айганым' },
      { role: 'Бухгалтерия', name: 'Иванова Анна' }
    );
  }

  return recipients;
}
