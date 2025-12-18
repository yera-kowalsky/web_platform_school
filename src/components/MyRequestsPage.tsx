import React, { useState } from 'react';
import { Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Request } from '../App';
import { useLanguage } from '../contexts/LanguageContext';

interface MyRequestsPageProps {
  requests: Request[];
  onSelectRequest: (request: Request) => void;
  initialFilter?: 'all' | 'pending' | 'approved' | 'rejected' | 'completed';
}

export default function MyRequestsPage({ requests, onSelectRequest, initialFilter = 'all' }: MyRequestsPageProps) {
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected' | 'completed'>(initialFilter);
  const { t } = useLanguage();

  const getStatusConfig = (status: Request['status']) => {
    switch (status) {
      case 'pending':
        return {
          label: t('status.pending'),
          icon: Clock,
          color: 'text-yellow-600',
          bg: 'bg-yellow-50',
          border: 'border-yellow-200'
        };
      case 'approved':
        return {
          label: t('status.approved'),
          icon: CheckCircle,
          color: 'text-green-600',
          bg: 'bg-green-50',
          border: 'border-green-200'
        };
      case 'rejected':
        return {
          label: t('status.rejected'),
          icon: XCircle,
          color: 'text-red-600',
          bg: 'bg-red-50',
          border: 'border-red-200'
        };
      case 'completed':
        return {
          label: t('status.completed'),
          icon: CheckCircle,
          color: 'text-blue-600',
          bg: 'bg-blue-50',
          border: 'border-blue-200'
        };
    }
  };

  const filteredRequests = filter === 'all' 
    ? requests 
    : requests.filter(req => req.status === filter);

  return (
    <div className="space-y-4 md:space-y-6">
      <div>
        <h2 className="text-xl md:text-2xl text-gray-900 mb-1 md:mb-2">{t('myRequests.title')}</h2>
        <p className="text-sm md:text-base text-gray-600">{t('myRequests.description')}</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl md:rounded-2xl p-3 md:p-4 shadow-md">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {[
            { key: 'all', label: t('myRequests.all') },
            { key: 'pending', label: t('myRequests.pending') },
            { key: 'approved', label: t('myRequests.approved') },
            { key: 'completed', label: t('status.completed') },
            { key: 'rejected', label: t('myRequests.rejected') }
          ].map((filterOption) => (
            <button
              key={filterOption.key}
              onClick={() => setFilter(filterOption.key as any)}
              className={`px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm whitespace-nowrap transition-colors ${
                filter === filterOption.key
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filterOption.label}
            </button>
          ))}
        </div>
      </div>

      {/* Requests List */}
      {filteredRequests.length === 0 ? (
        <div className="bg-white rounded-xl md:rounded-2xl p-8 md:p-12 shadow-md text-center">
          <AlertCircle className="w-10 h-10 md:w-12 md:h-12 text-gray-400 mx-auto mb-3 md:mb-4" />
          <p className="text-sm md:text-base text-gray-500">{t('myRequests.noRequests')}</p>
        </div>
      ) : (
        <div className="space-y-3 md:space-y-4">
          {filteredRequests.map((request) => {
            const statusConfig = getStatusConfig(request.status);
            const StatusIcon = statusConfig.icon;
            
            return (
              <div
                key={request.id}
                className={`bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-md hover:shadow-lg transition-shadow border-2 ${statusConfig.border}`}
              >
                <div className="flex items-start justify-between mb-3 md:mb-4 gap-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base md:text-lg text-gray-900 mb-1 truncate">{request.type}</h3>
                    <p className="text-xs md:text-sm text-gray-500">Номер заявки: #{request.id}</p>
                    <p className="text-xs md:text-sm text-gray-500">Подано: {new Date(request.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                  <div className={`flex items-center gap-1 md:gap-2 px-2 md:px-3 py-1 ${statusConfig.bg} rounded-full flex-shrink-0`}>
                    <StatusIcon className={`w-3 h-3 md:w-4 md:h-4 ${statusConfig.color}`} />
                    <span className={`text-xs md:text-sm ${statusConfig.color} whitespace-nowrap`}>
                      {statusConfig.label}
                    </span>
                  </div>
                </div>

                {request.approver && (
                  <div className="flex items-center gap-2 text-xs md:text-sm text-gray-600 mb-3 md:mb-4">
                    <span className="text-gray-500">Ответственный:</span>
                    <span className="truncate">{request.approver}</span>
                  </div>
                )}

                {/* Request Details Preview */}
                <div className="bg-gray-50 rounded-lg p-3 md:p-4 space-y-2">
                  {Object.entries(request.details).slice(0, 2).map(([key, value]) => {
                    // Skip arrays and objects for preview
                    if (Array.isArray(value) || (typeof value === 'object' && value !== null)) {
                      if (key === 'items' && Array.isArray(value)) {
                        return (
                          <div key={key} className="flex justify-between gap-2 text-xs md:text-sm">
                            <span className="text-gray-500 capitalize flex-shrink-0">Товаров:</span>
                            <span className="text-gray-900 text-right truncate">{value.length} шт.</span>
                          </div>
                        );
                      }
                      return null;
                    }
                    
                    return (
                      <div key={key} className="flex justify-between gap-2 text-xs md:text-sm">
                        <span className="text-gray-500 capitalize flex-shrink-0">{key}:</span>
                        <span className="text-gray-900 text-right truncate">{String(value)}</span>
                      </div>
                    );
                  })}
                </div>

                <button
                  className="mt-3 md:mt-4 w-full py-2 text-xs md:text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                  onClick={() => onSelectRequest(request)}
                >
                  Подробнее
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}