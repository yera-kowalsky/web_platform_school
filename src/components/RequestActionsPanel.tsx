import React, { useState } from 'react';
import { Check, X, FileText, Send, Package, DollarSign, Warehouse, Truck } from 'lucide-react';
import { Request } from '../App';

interface RequestActionsPanelProps {
  request: Request;
  userRole: string;
  onAction: (action: string, comment: string, attachments?: File[]) => void;
}

interface ActionConfig {
  type: string;
  actions: Array<{
    id: string;
    label: string;
    color: string;
    icon: any;
  }>;
  commentRequired?: boolean;
  commentRequiredOnReject?: boolean;
  commentRequiredOnSendBack?: boolean;
  allowAttachments?: boolean;
  attachmentLabel?: string;
  helpText?: string;
}

// Определяем, какие действия доступны для каждой роли и типа заявки
const getAvailableActions = (requestType: string, userRole: string, requestStatus: string, approvalHistory: any[]): ActionConfig | null => {
  // Если заявка уже завершена, не показываем кнопки
  if (requestStatus === 'completed' || requestStatus === 'rejected') {
    return null;
  }

  const roleMap: { [key: string]: string } = {
    'Директор': 'director',
    'зам директор': 'deputy',
    'Юрист': 'lawyer',
    'Завхоз': 'maintenance',
    'снабженец': 'procurement',
    'HR': 'hr',
    'Бухгалтер': 'accountant',
    'Склад': 'warehouse',
    'Руководитель отдела': 'department_head'
  };

  const role = roleMap[userRole];

  // Директор
  if (role === 'director') {
    if (['Пригласить гостя', 'Аванс', 'Договор ГПХ', 'Оплата за товар', 'Оказание услуг'].includes(requestType)) {
      return {
        type: 'approve_reject',
        actions: [
          { id: 'approve', label: 'Одобряю', color: 'green', icon: Check },
          { id: 'reject', label: 'Отказываю', color: 'red', icon: X }
        ],
        commentRequired: false,
        commentRequiredOnReject: true
      };
    }

    // Для отпусков и отгулов - директор получает только уведомления
    if (['Отпуск', 'Социальный отпуск', 'Отгул'].includes(requestType)) {
      // Проверяем, одобрил ли руководитель отдела
      const departmentApproved = approvalHistory.some(h => 
        h.position === 'Руководитель отдела' && h.action === 'approved'
      );
      
      if (departmentApproved) {
        return {
          type: 'approve_reject',
          actions: [
            { id: 'approve', label: 'Одобряю', color: 'green', icon: Check },
            { id: 'reject', label: 'Отказываю', color: 'red', icon: X }
          ],
          commentRequired: false,
          commentRequiredOnReject: true
        };
      }
    }
  }

  // Заместитель директора
  if (role === 'deputy') {
    if (['Запросить кабинет'].includes(requestType)) {
      return {
        type: 'approve_reject',
        actions: [
          { id: 'approve', label: 'Одобряю', color: 'green', icon: Check },
          { id: 'reject', label: 'Отказываю', color: 'red', icon: X }
        ],
        commentRequired: false,
        commentRequiredOnReject: true
      };
    }
  }

  // Юрист
  if (role === 'lawyer') {
    if (['Договор ГПХ', 'Оплата за товар', 'Оказание услуг'].includes(requestType)) {
      return {
        type: 'lawyer_actions',
        actions: [
          { id: 'completed', label: 'Исполнено (договор готов)', color: 'green', icon: Check },
          { id: 'send_back', label: 'Отправить на доработку', color: 'yellow', icon: Send }
        ],
        commentRequired: false,
        commentRequiredOnSendBack: true
      };
    }
  }

  // Завхоз
  if (role === 'maintenance') {
    if (['АХО', 'Канцтовары'].includes(requestType)) {
      return {
        type: 'complete_reject',
        actions: [
          { id: 'completed', label: 'Исполнено', color: 'green', icon: Check },
          { id: 'reject', label: 'Отказано', color: 'red', icon: X }
        ],
        commentRequired: false,
        commentRequiredOnReject: true,
        helpText: requestType === 'Канцтовары' 
          ? 'При нажатии \"Исполнено\" инициатор получит уведомление \"Можете забрать канцтовары\"'
          : undefined
      };
    }

    // Для оплаты товара - два этапа
    if (requestType === 'Оплата за товар') {
      // Проверяем, был ли выбор "есть/нет на складе"
      const hasStockCheck = approvalHistory.some(h => 
        h.comment?.includes('складе') && (h.comment?.includes('Есть') || h.comment?.includes('Нет'))
      );
      
      // Этап 1: Проверка наличия на складе
      if (!hasStockCheck) {
        return {
          type: 'stock_check',
          actions: [
            { id: 'in_stock', label: 'Есть на складе', color: 'green', icon: Warehouse },
            { id: 'out_of_stock', label: 'Нет на складе', color: 'orange', icon: X }
          ],
          helpText: 'Если товар есть - заявка завершится и инициатор получит товар. Если нет - заявка пойдет снабженцу для закупки'
        };
      }
      
      // Этап 2: После оплаты - подтверждение поступления товара
      const accountantPaid = approvalHistory.some(h => 
        h.position === 'Бухгалтер' && h.comment?.includes('Оплачено')
      );
      
      if (accountantPaid) {
        return {
          type: 'goods_received',
          actions: [
            { id: 'goods_arrived', label: 'Товар поступил', color: 'green', icon: Package }
          ],
          helpText: 'После получения товара нажмите кнопку. Инициатор получит уведомление \"Ваш товар поступил, можете получить\"'
        };
      }
    }
  }

  // Снабженец
  if (role === 'procurement') {
    // Для "Оплата за товар" - только если товара нет на складе
    if (requestType === 'Оплата за товар') {
      // Если товара нет - прикрепляем счета и отправляем директору
      const outOfStock = approvalHistory.some(h => 
        h.comment?.includes('Нет на складе')
      );
      
      if (!outOfStock) {
        return null; // Завхоз обрабатывает сначала
      }
      
      const directorApproved = approvalHistory.some(h => 
        h.position === 'Директор' && h.action === 'approved'
      );
      
      // Этап: прикрепить счета и отправить директору
      if (!directorApproved) {
        return {
          type: 'attach_invoice',
          actions: [
            { id: 'send_to_director', label: 'Отправить директору', color: 'blue', icon: Send }
          ],
          allowAttachments: true,
          attachmentLabel: 'Прикрепить счет, КП или прайс (1-3 файла)',
          helpText: 'Прикрепите документы и отправьте директору на одобрение'
        };
      }
    }
      
    // Для "Оказание услуг"
    if (requestType === 'Оказание услуг') {
      const directorApproved = approvalHistory.some(h => 
        h.position === 'Директор' && h.action === 'approved'
      );
      const accountantPaid = approvalHistory.some(h => 
        h.position === 'Бухгалтер' && h.comment?.includes('Оплачено')
      );

      // Начальный этап - отправка счета директору
      if (!directorApproved) {
        return {
          type: 'procurement_initial',
          actions: [
            { id: 'send_to_director', label: 'Отправить директору', color: 'blue', icon: Send }
          ],
          allowAttachments: true,
          attachmentLabel: 'Прикрепить счет (1-3 файла)',
          helpText: 'Прикрепите счет и отправьте директору на одобрение'
        };
      }

      // Финальный этап - услуга выполнена
      if (accountantPaid) {
        return {
          type: 'procurement_final',
          actions: [
            { id: 'service_completed', label: 'Услуга выполнена', color: 'purple', icon: Check }
          ],
          helpText: 'Услуга выполнена исполнителем'
        };
      }
    }

    if (requestType === 'Канцтовары') {
      return {
        type: 'procurement_final',
        actions: [
          { id: 'goods_arrived', label: 'Канцтовары пришли', color: 'purple', icon: Package }
        ],
        helpText: 'После получения канцтоваров нажмите эту кнопку. Инициатор получит уведомление \"Канцтовары можно забрать\"'
      };
    }
  }

  // HR
  if (role === 'hr') {
    if (['Справка с места работы'].includes(requestType)) {
      return {
        type: 'complete_reject',
        actions: [
          { id: 'completed', label: 'Исполнено', color: 'green', icon: Check },
          { id: 'reject', label: 'Отказано', color: 'red', icon: X }
        ],
        commentRequired: false,
        commentRequiredOnReject: true,
        helpText: 'При нажатии "Исполнено" инициатор получит уведомление "Справка готова. Можете забрать в отделе кадров"'
      };
    }
    
    if (['Отпуск', 'Социальный отпуск'].includes(requestType)) {
      return {
        type: 'hr_vacation',
        actions: [
          { id: 'completed', label: 'Исполнено (Приказ готов)', color: 'green', icon: Check },
          { id: 'send_back', label: 'Отправить инициатору', color: 'yellow', icon: Send }
        ],
        commentRequired: false,
        commentRequiredOnSendBack: true,
        helpText: requestType === 'Отпуск'
          ? 'При нажатии "Исполнено" приказ будет передан в бухгалтерию для оплаты'
          : 'При нажатии "Исполнено" отпуск будет оформлен (без оплаты)'
      };
    }
  }

  // Бухгалтер
  if (role === 'accountant') {
    if (['Справка о зарплате'].includes(requestType)) {
      return {
        type: 'accountant_reference',
        actions: [
          { id: 'completed', label: 'Готово', color: 'green', icon: Check },
          { id: 'send_back', label: 'Отправить обратно', color: 'yellow', icon: Send }
        ],
        commentRequired: false,
        commentRequiredOnSendBack: true
      };
    }

    if (['Аванс', 'Отпуск'].includes(requestType)) {
      return {
        type: 'accountant_payment',
        actions: [
          { id: 'paid', label: 'Оплачено', color: 'green', icon: DollarSign }
        ],
        helpText: requestType === 'Аванс'
          ? 'После оплаты инициатор получит уведомление "Аванс по вашей заявке выплачен"'
          : 'После оплаты инициатор получит уведомление "Ваш отпускной оплачен"'
      };
    }

    if (['Оплата за товар', 'Оказание услуг'].includes(requestType)) {
      return {
        type: 'accountant_payment',
        actions: [
          { id: 'paid', label: 'Оплачено', color: 'green', icon: DollarSign }
        ],
        helpText: 'После оплаты снабженец получит уведомлене об оплате'
      };
    }
  }

  // Склад
  if (role === 'warehouse') {
    if (['Оплата за товар'].includes(requestType)) {
      return {
        type: 'warehouse_check',
        actions: [
          { id: 'in_stock', label: 'Есть на складе', color: 'green', icon: Warehouse },
          { id: 'out_of_stock', label: 'Нет на складе', color: 'yellow', icon: X }
        ],
        helpText: 'Если товар есть на складе - заявка пойдет завхозу. Если нет - снабженцу для закупки'
      };
    }
  }

  // Руководитель отдела
  if (role === 'department_head') {
    if (['Отпуск', 'Социальный отпуск', 'Отгул'].includes(requestType)) {
      return {
        type: 'approve_reject',
        actions: [
          { id: 'approve', label: 'Одобряю', color: 'green', icon: Check },
          { id: 'reject', label: 'Отказываю', color: 'red', icon: X }
        ],
        commentRequired: false,
        commentRequiredOnReject: true,
        helpText: requestType === 'Отгул'
          ? 'Директор получит уведомление о вашем решении'
          : 'После одобрения заявка пойдет директору школы'
      };
    }
  }

  return null;
};

export default function RequestActionsPanel({ request, userRole, onAction }: RequestActionsPanelProps) {
  const [comment, setComment] = useState('');
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const availableActions = getAvailableActions(request.type, userRole, request.status, request.approvalHistory);

  if (!availableActions) {
    return null;
  }

  const handleActionClick = (actionId: string) => {
    setSelectedAction(actionId);
    setShowConfirmation(true);
  };

  const handleConfirm = () => {
    if (!selectedAction) return;

    // Проверяем обязательность комментария
    const isReject = selectedAction === 'reject';
    const isSendBack = selectedAction === 'send_back';

    if ((isReject && availableActions.commentRequiredOnReject && !comment.trim()) ||
        (isSendBack && availableActions.commentRequiredOnSendBack && !comment.trim())) {
      alert('Комментарий обязателен для этого действия');
      return;
    }

    onAction(selectedAction, comment, attachments.length > 0 ? attachments : undefined);
    setShowConfirmation(false);
    setComment('');
    setSelectedAction(null);
    setAttachments([]);
  };

  const handleCancel = () => {
    setShowConfirmation(false);
    setComment('');
    setSelectedAction(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files).slice(0, 3);
      setAttachments(files);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md">
      <h3 className="text-lg text-gray-900 mb-4">Действия по заявке</h3>

      {!showConfirmation ? (
        <>
          {/* Help Text */}
          {availableActions.helpText && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 text-sm text-blue-800">
              💡 {availableActions.helpText}
            </div>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
            {availableActions.actions.map((action) => {
              const Icon = action.icon;
              const colorClasses = {
                green: 'bg-green-600 hover:bg-green-700 text-white',
                red: 'bg-red-600 hover:bg-red-700 text-white',
                blue: 'bg-blue-600 hover:bg-blue-700 text-white',
                yellow: 'bg-yellow-600 hover:bg-yellow-700 text-white',
                orange: 'bg-orange-600 hover:bg-orange-700 text-white',
                purple: 'bg-purple-600 hover:bg-purple-700 text-white'
              };

              return (
                <button
                  key={action.id}
                  onClick={() => handleActionClick(action.id)}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-colors shadow-md ${colorClasses[action.color as keyof typeof colorClasses]}`}
                >
                  <Icon className="w-5 h-5" />
                  {action.label}
                </button>
              );
            })}
          </div>

          {/* File Upload */}
          {availableActions.allowAttachments && (
            <div className="mt-4">
              <label className="block text-sm text-gray-700 mb-2">
                {availableActions.attachmentLabel}
              </label>
              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              {attachments.length > 0 && (
                <div className="mt-2 text-sm text-gray-600">
                  Выбрано файлов: {attachments.length}
                  <ul className="list-disc list-inside mt-1">
                    {attachments.map((file, index) => (
                      <li key={index}>{file.name}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Comment Field */}
          <div className="mt-4">
            <label className="block text-sm text-gray-700 mb-2">
              Комментарий {availableActions.commentRequired && <span className="text-red-500">*</span>}
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Введите комментарий..."
            />
          </div>
        </>
      ) : (
        <>
          {/* Confirmation Dialog */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <p className="text-sm text-blue-900">
              Вы уверены, что хотите выполнить действие: <strong>{availableActions.actions.find(a => a.id === selectedAction)?.label}</strong>?
            </p>
            {comment && (
              <div className="mt-3">
                <p className="text-xs text-blue-700 mb-1">Ваш комментарий:</p>
                <p className="text-sm text-blue-900 bg-white p-2 rounded border border-blue-200">
                  {comment}
                </p>
              </div>
            )}
            {attachments.length > 0 && (
              <div className="mt-3">
                <p className="text-xs text-blue-700 mb-1">Прикрепленные файлы:</p>
                <ul className="list-disc list-inside text-sm text-blue-900">
                  {attachments.map((file, index) => (
                    <li key={index}>{file.name}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleConfirm}
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Подтвердить
            </button>
            <button
              onClick={handleCancel}
              className="px-6 py-3 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Отмена
            </button>
          </div>
        </>
      )}
    </div>
  );
}