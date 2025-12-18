import React from 'react';
import { ArrowLeft, Clock, User, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import RequestActionsPanel from './RequestActionsPanel';
import RequestRouteMap from './RequestRouteMap';

interface ApprovalStep {
  timestamp: string;
  action: 'submitted' | 'received' | 'approved' | 'rejected' | 'completed';
  performedBy?: string;
  position?: string;
  comment?: string;
}

interface RequestDetailPageProps {
  request: {
    id: string;
    type: string;
    date: string;
    status: 'pending' | 'approved' | 'rejected' | 'completed';
    details: any;
    approvalHistory: ApprovalStep[];
  };
  onBack: () => void;
  userRole: string;
  onRequestAction?: (requestId: string, action: string, comment: string, attachments?: File[]) => void;
}

export default function RequestDetailPage({ request, onBack, userRole, onRequestAction }: RequestDetailPageProps) {
  const getActionLabel = (action: ApprovalStep['action']) => {
    switch (action) {
      case 'submitted':
        return 'Заявка отправлена';
      case 'received':
        return 'Получил';
      case 'approved':
        return 'Одобрено';
      case 'rejected':
        return 'Отклонено';
      case 'completed':
        return 'Готово';
    }
  };

  const getActionIcon = (action: ApprovalStep['action']) => {
    switch (action) {
      case 'submitted':
        return <AlertCircle className="w-5 h-5 text-blue-600" />;
      case 'received':
        return <User className="w-5 h-5 text-purple-600" />;
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-blue-600" />;
    }
  };

  const getActionColor = (action: ApprovalStep['action']) => {
    switch (action) {
      case 'submitted':
        return 'bg-blue-50 border-blue-200';
      case 'received':
        return 'bg-purple-50 border-purple-200';
      case 'approved':
        return 'bg-green-50 border-green-200';
      case 'rejected':
        return 'bg-red-50 border-red-200';
      case 'completed':
        return 'bg-blue-50 border-blue-200';
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusConfig = () => {
    switch (request.status) {
      case 'pending':
        return {
          label: 'На рассмотрении',
          color: 'bg-yellow-100 text-yellow-800 border-yellow-300'
        };
      case 'approved':
        return {
          label: 'Одобрено',
          color: 'bg-green-100 text-green-800 border-green-300'
        };
      case 'rejected':
        return {
          label: 'Отклонено',
          color: 'bg-red-100 text-red-800 border-red-300'
        };
      case 'completed':
        return {
          label: 'Выполнено',
          color: 'bg-blue-100 text-blue-800 border-blue-300'
        };
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 md:gap-4">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
        >
          <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 text-gray-600" />
        </button>
        <div className="flex-1 min-w-0">
          <h2 className="text-xl md:text-2xl text-gray-900 truncate">{request.type}</h2>
          <p className="text-xs md:text-sm text-gray-500">Номер заявки: #{request.id}</p>
        </div>
        <div className={`px-3 py-1 md:px-4 md:py-2 rounded-full border ${statusConfig.color} flex-shrink-0`}>
          <span className="text-xs md:text-sm">{statusConfig.label}</span>
        </div>
      </div>

      {/* Route Map */}
      <RequestRouteMap requestType={request.type} approvalHistory={request.approvalHistory} />

      {/* Request Details */}
      <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-md">
        <h3 className="text-base md:text-lg text-gray-900 mb-3 md:mb-4">Детали заявки</h3>
        <div className="space-y-3">
          {Object.entries(request.details).map(([key, value]) => {
            // Handle items array for Purchase requests
            if (key === 'items' && Array.isArray(value)) {
              return (
                <div key={key} className="py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-500 capitalize mb-2 block">Список товаров:</span>
                  <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                    {value.map((item: any, index: number) => (
                      <div key={item.id || index} className="text-sm">
                        <div className="flex gap-2">
                          <span className="text-gray-500">{index + 1}.</span>
                          <div className="flex-1">
                            <div className="text-gray-900">{item.name}</div>
                            <div className="text-gray-600 text-xs">{item.characteristics}</div>
                            <div className="text-gray-600 text-xs">Количество: {item.quantity}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            
            // Handle documents array
            if (key === 'documents' && Array.isArray(value) && value.length > 0) {
              return (
                <div key={key} className="py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-500 capitalize mb-2 block">Прикрепленные документы:</span>
                  <div className="bg-gray-50 rounded-lg p-3 space-y-1">
                    {value.map((doc: string, index: number) => (
                      <div key={index} className="text-sm text-gray-900">• {doc}</div>
                    ))}
                  </div>
                </div>
              );
            }
            
            // Skip objects and arrays that we haven't handled
            if (Array.isArray(value) || (typeof value === 'object' && value !== null)) {
              return null;
            }
            
            // Skip internal fields
            if (key === 'submittedAt') {
              return null;
            }
            
            return (
              <div key={key} className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-gray-100 last:border-0">
                <span className="text-sm text-gray-500 capitalize mb-1 sm:mb-0">{key}:</span>
                <span className="text-sm text-gray-900 break-words">{String(value)}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Approval History Timeline */}
      <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-md">
        <h3 className="text-base md:text-lg text-gray-900 mb-4 md:mb-6">История согласования</h3>
        
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-[13px] md:left-[17px] top-0 bottom-0 w-0.5 bg-gray-200" />

          {/* Timeline Items */}
          <div className="space-y-4 md:space-y-6">
            {request.approvalHistory.map((step, index) => (
              <div key={index} className="relative pl-8 md:pl-12">
                {/* Timeline Dot */}
                <div className="absolute left-0 top-1">
                  {getActionIcon(step.action)}
                </div>

                {/* Content */}
                <div className={`border rounded-lg p-3 md:p-4 ${getActionColor(step.action)}`}>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm md:text-base text-gray-900">
                        {getActionLabel(step.action)}
                        {step.performedBy && (
                          <span className="ml-1">
                            {step.position && `${step.position} – `}
                            {step.performedBy}
                          </span>
                        )}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-xs md:text-sm text-gray-600 flex-shrink-0">
                      <Clock className="w-3 h-3 md:w-4 md:h-4" />
                      <span className="whitespace-nowrap">{formatTime(step.timestamp)}</span>
                    </div>
                  </div>
                  
                  {step.comment && (
                    <div className="mt-2 pt-2 border-t border-gray-200/50">
                      <p className="text-xs md:text-sm text-gray-700">
                        <strong>Комментарий:</strong> {step.comment}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons (if pending) */}
      {request.status === 'pending' && onRequestAction && (
        <>
          <p className="text-sm text-gray-600 mb-4 px-4">
            Ожидает действия от: <strong>{request.approvalHistory[request.approvalHistory.length - 1]?.position || 'Руководителя'}</strong>
          </p>
          <RequestActionsPanel
            request={request}
            userRole={userRole}
            onAction={(action, comment, attachments) => onRequestAction(request.id, action, comment, attachments)}
          />
        </>
      )}
    </div>
  );
}