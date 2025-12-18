import React, { useState } from 'react';
import { Users, DoorOpen, Wrench, UserCheck, Wallet, FileSignature, Clock, Pencil, ChevronRight, ArrowLeft, Monitor } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { canUserSeeRequestType, canUserInitiateRequest } from '../utils/adminSettings';

interface NewRequestPageProps {
  onSelectType: (type: string) => void;
  userEmail?: string;
  userPosition?: string;
}

export default function NewRequestPage({ onSelectType, userEmail = '', userPosition = '' }: NewRequestPageProps) {
  const [showAccountingSubmenu, setShowAccountingSubmenu] = useState(false);
  const { t } = useLanguage();

  const allRequestTypes = [
    {
      id: 'guest',
      title: t('requests.guest'),
      description: t('requests.guestDesc'),
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      id: 'room',
      title: t('requests.room'),
      description: t('requests.roomDesc'),
      icon: DoorOpen,
      color: 'bg-purple-500'
    },
    {
      id: 'maintenance',
      title: t('requests.maintenance'),
      description: t('requests.maintenanceDesc'),
      icon: Wrench,
      color: 'bg-orange-500'
    },
    {
      id: 'it-support',
      title: 'IT-поддержка',
      description: 'Техническая поддержка компьютеров и оборудования',
      icon: Monitor,
      color: 'bg-blue-600'
    },
    {
      id: 'leave',
      title: t('requests.leave'),
      description: t('requests.leaveDesc'),
      icon: UserCheck,
      color: 'bg-green-500'
    },
    {
      id: 'accounting',
      title: t('newRequest.accounting'),
      description: t('newRequest.accountingDesc'),
      icon: Wallet,
      color: 'bg-teal-500',
      isCategory: true
    },
    {
      id: 'purchase',
      title: t('requests.purchase'),
      description: t('requests.purchaseDesc'),
      icon: Wallet,
      color: 'bg-indigo-500'
    },
    {
      id: 'service',
      title: t('requests.service'),
      description: t('requests.serviceDesc'),
      icon: FileSignature,
      color: 'bg-pink-500'
    },
    {
      id: 'contract',
      title: t('requests.contract'),
      description: t('requests.contractDesc'),
      icon: FileSignature,
      color: 'bg-red-500'
    },
    {
      id: 'timeoff',
      title: t('requests.timeoff'),
      description: t('requests.timeoffDesc'),
      icon: Clock,
      color: 'bg-yellow-500'
    },
    {
      id: 'supplies',
      title: t('requests.supplies'),
      description: t('requests.suppliesDesc'),
      icon: Pencil,
      color: 'bg-lime-500'
    }
  ];

  const allAccountingTypes = [
    {
      id: 'advance',
      title: t('requests.advance'),
      description: t('requests.advanceDesc'),
      icon: Wallet,
      color: 'bg-cyan-500'
    },
    {
      id: 'salary-reference',
      title: t('requests.salaryReference'),
      description: t('requests.salaryReferenceDesc'),
      icon: Wallet,
      color: 'bg-teal-500'
    }
  ];

  // Filter request types based on user permissions
  const requestTypes = allRequestTypes.filter(type => {
    if (type.isCategory) {
      // Show accounting category if user can see at least one accounting type
      return allAccountingTypes.some(accType => 
        canUserSeeRequestType(accType.id, userEmail, userPosition) &&
        canUserInitiateRequest(accType.id, userEmail, userPosition)
      );
    }
    return canUserSeeRequestType(type.id, userEmail, userPosition) &&
           canUserInitiateRequest(type.id, userEmail, userPosition);
  });

  const accountingTypes = allAccountingTypes.filter(type =>
    canUserSeeRequestType(type.id, userEmail, userPosition) &&
    canUserInitiateRequest(type.id, userEmail, userPosition)
  );

  const handleCardClick = (type: any) => {
    if (type.isCategory && type.id === 'accounting') {
      setShowAccountingSubmenu(true);
    } else {
      onSelectType(type.id);
    }
  };

  if (showAccountingSubmenu) {
    return (
      <div className="space-y-4 md:space-y-6">
        <div>
          <button
            onClick={() => setShowAccountingSubmenu(false)}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-3 md:mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
            <span className="text-sm md:text-base">{t('common.back')}</span>
          </button>
          <h2 className="text-xl md:text-2xl text-gray-900 mb-1 md:mb-2">{t('newRequest.accountingTitle')}</h2>
          <p className="text-sm md:text-base text-gray-600">{t('newRequest.accountingSubtitle')}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {accountingTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => onSelectType(type.id)}
              className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-md hover:shadow-lg transition-all hover:scale-105 text-left group"
            >
              <div className={`w-10 h-10 md:w-14 md:h-14 ${type.color} rounded-lg md:rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform`}>
                <type.icon className="w-5 h-5 md:w-7 md:h-7 text-white" />
              </div>
              <h3 className="text-sm md:text-lg text-gray-900 mb-1 md:mb-2 leading-tight">{type.title}</h3>
              <p className="text-xs md:text-sm text-gray-500 leading-tight line-clamp-2">{type.description}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <div>
        <h2 className="text-xl md:text-2xl text-gray-900 mb-1 md:mb-2">{t('newRequest.title')}</h2>
        <p className="text-sm md:text-base text-gray-600">{t('newRequest.description')}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {requestTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => handleCardClick(type)}
            className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-md hover:shadow-lg transition-all hover:scale-105 text-left group relative"
          >
            <div className={`w-10 h-10 md:w-14 md:h-14 ${type.color} rounded-lg md:rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform`}>
              <type.icon className="w-5 h-5 md:w-7 md:h-7 text-white" />
            </div>
            <h3 className="text-sm md:text-lg text-gray-900 mb-1 md:mb-2 leading-tight">{type.title}</h3>
            <p className="text-xs md:text-sm text-gray-500 leading-tight line-clamp-2">{type.description}</p>
            {type.isCategory && (
              <ChevronRight className="absolute top-4 right-4 w-5 h-5 md:w-6 md:h-6 text-gray-400 group-hover:text-gray-600 transition-colors" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}