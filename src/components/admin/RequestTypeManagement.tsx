import React, { useState } from 'react';
import { Settings, ChevronDown, ChevronUp, Eye, UserPlus, GitBranch, Plus, X, Save } from 'lucide-react';
import { 
  getAdminSettings, 
  saveAdminSettings, 
  RequestTypeSettings,
  AccessRule,
  ApprovalRouteStep 
} from '../../utils/adminSettings';
import ApprovalRouteEditor from './ApprovalRouteEditor';

interface UserData {
  fullName: string;
  position: string;
  email: string;
}

interface RequestTypeManagementProps {
  users: UserData[];
}

export default function RequestTypeManagement({ users }: RequestTypeManagementProps) {
  const [settings, setSettings] = useState(getAdminSettings());
  const [expandedType, setExpandedType] = useState<string | null>(null);
  const [editingSection, setEditingSection] = useState<{
    typeId: string;
    section: 'visibility' | 'initiators' | 'route';
  } | null>(null);

  const positions = [
    'Директор',
    'HR Менеджер',
    'Бухгалтер',
    'Завхоз',
    'Охрана',
    'Учитель',
    'Зам. по учебной части',
    'Офис-менеджер',
    'Сотрудник',
    'Юрист',
    'снабженец',
    'зам директор',
    'HR',
    'Бухгалтерия',
    'Склад',
    'Руководитель отдела'
  ];

  const handleToggleExpand = (typeId: string) => {
    setExpandedType(expandedType === typeId ? null : typeId);
  };

  const handleSaveSettings = () => {
    saveAdminSettings(settings);
    alert('Настройки сохранены');
    setEditingSection(null);
  };

  const handleAddAccessRule = (typeId: string, field: 'visibleTo' | 'initiators', rule: AccessRule) => {
    setSettings(prev => ({
      ...prev,
      requestTypes: prev.requestTypes.map(rt => {
        if (rt.id === typeId) {
          // Remove "all" if adding specific rules
          const currentRules = rt[field];
          const filteredRules = currentRules.filter(r => !(r.type === 'position' && r.value === 'all'));
          
          // Check if rule already exists
          const exists = filteredRules.some(r => 
            r.type === rule.type && r.value === rule.value
          );
          
          if (!exists) {
            return {
              ...rt,
              [field]: [...filteredRules, rule]
            };
          }
        }
        return rt;
      })
    }));
  };

  const handleRemoveAccessRule = (typeId: string, field: 'visibleTo' | 'initiators', index: number) => {
    setSettings(prev => ({
      ...prev,
      requestTypes: prev.requestTypes.map(rt => {
        if (rt.id === typeId) {
          const newRules = rt[field].filter((_, i) => i !== index);
          // If no rules left, add "all"
          if (newRules.length === 0) {
            newRules.push({ type: 'position', value: 'all' });
          }
          return {
            ...rt,
            [field]: newRules
          };
        }
        return rt;
      })
    }));
  };

  const handleAddRouteStep = (typeId: string, step: ApprovalRouteStep) => {
    setSettings(prev => ({
      ...prev,
      requestTypes: prev.requestTypes.map(rt => {
        if (rt.id === typeId) {
          return {
            ...rt,
            approvalRoute: [...rt.approvalRoute, step].sort((a, b) => a.order - b.order)
          };
        }
        return rt;
      })
    }));
  };

  const handleRemoveRouteStep = (typeId: string, index: number) => {
    setSettings(prev => ({
      ...prev,
      requestTypes: prev.requestTypes.map(rt => {
        if (rt.id === typeId) {
          return {
            ...rt,
            approvalRoute: rt.approvalRoute.filter((_, i) => i !== index)
          };
        }
        return rt;
      })
    }));
  };

  const handleUpdateRouteStep = (typeId: string, index: number, updates: Partial<ApprovalRouteStep>) => {
    setSettings(prev => ({
      ...prev,
      requestTypes: prev.requestTypes.map(rt => {
        if (rt.id === typeId) {
          return {
            ...rt,
            approvalRoute: rt.approvalRoute.map((step, i) => 
              i === index ? { ...step, ...updates } : step
            ).sort((a, b) => a.order - b.order)
          };
        }
        return rt;
      })
    }));
  };

  const handleUpdateApprovalRoute = (typeId: string, newRoute: ApprovalRouteStep[]) => {
    setSettings(prev => ({
      ...prev,
      requestTypes: prev.requestTypes.map(rt => {
        if (rt.id === typeId) {
          return {
            ...rt,
            approvalRoute: newRoute
          };
        }
        return rt;
      })
    }));
  };

  const renderAccessRules = (
    typeId: string, 
    rules: AccessRule[], 
    field: 'visibleTo' | 'initiators',
    label: string
  ) => {
    const isAll = rules.some(r => r.type === 'position' && r.value === 'all');
    
    return (
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm text-gray-900">{label}</h4>
        </div>

        {isAll ? (
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
            <Eye className="w-4 h-4" />
            <span>Доступно всем сотрудникам</span>
          </div>
        ) : (
          <div className="space-y-2 mb-3">
            {rules.map((rule, index) => (
              <div key={index} className="flex items-center justify-between bg-white rounded px-3 py-2 text-sm">
                <div className="flex items-center gap-2">
                  {rule.type === 'user' ? (
                    <>
                      <span className="text-gray-600">Пользователь:</span>
                      <span className="text-gray-900">{users.find(u => u.email === rule.value)?.fullName || rule.value}</span>
                    </>
                  ) : (
                    <>
                      <span className="text-gray-600">Должность:</span>
                      <span className="text-gray-900">{rule.value}</span>
                    </>
                  )}
                </div>
                <button
                  onClick={() => handleRemoveAccessRule(typeId, field, index)}
                  className="text-red-600 hover:text-red-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Add Rules */}
        <div className="space-y-2">
          <select
            onChange={(e) => {
              if (e.target.value) {
                handleAddAccessRule(typeId, field, {
                  type: 'position',
                  value: e.target.value
                });
                e.target.value = '';
              }
            }}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="">+ Добавить должность</option>
            {positions.map(pos => (
              <option key={pos} value={pos}>{pos}</option>
            ))}
          </select>

          <select
            onChange={(e) => {
              if (e.target.value) {
                handleAddAccessRule(typeId, field, {
                  type: 'user',
                  value: e.target.value
                });
                e.target.value = '';
              }
            }}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="">+ Добавить пользователя</option>
            {users.map(user => (
              <option key={user.email} value={user.email}>
                {user.fullName} ({user.email})
              </option>
            ))}
          </select>
        </div>
      </div>
    );
  };

  const renderApprovalRoute = (typeId: string, route: ApprovalRouteStep[]) => {
    const [newStepPosition, setNewStepPosition] = useState('');
    const [newStepOrder, setNewStepOrder] = useState('');

    const handleAddStep = () => {
      if (newStepPosition && newStepOrder) {
        handleAddRouteStep(typeId, {
          position: newStepPosition,
          order: parseInt(newStepOrder),
          required: true
        });
        setNewStepPosition('');
        setNewStepOrder('');
      }
    };

    return (
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm text-gray-900">Маршрут согласования</h4>
        </div>

        <div className="space-y-2 mb-3">
          {route.map((step, index) => (
            <div key={index} className="flex items-center gap-3 bg-white rounded px-3 py-2">
              <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-sm flex-shrink-0">
                {step.order}
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  value={step.position}
                  onChange={(e) => handleUpdateRouteStep(typeId, index, { position: e.target.value })}
                  className="w-full px-2 py-1 text-sm border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>
              <input
                type="number"
                value={step.order}
                onChange={(e) => handleUpdateRouteStep(typeId, index, { order: parseInt(e.target.value) || 1 })}
                className="w-16 px-2 py-1 text-sm text-center border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-purple-500"
                min="1"
              />
              <button
                onClick={() => handleRemoveRouteStep(typeId, index)}
                className="text-red-600 hover:text-red-700 flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Add Step */}
        <div className="flex gap-2">
          <select
            value={newStepPosition}
            onChange={(e) => setNewStepPosition(e.target.value)}
            className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="">Выберите должность</option>
            {positions.map(pos => (
              <option key={pos} value={pos}>{pos}</option>
            ))}
          </select>
          <input
            type="number"
            value={newStepOrder}
            onChange={(e) => setNewStepOrder(e.target.value)}
            placeholder="Порядок"
            className="w-20 px-3 py-2 text-sm text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            min="1"
          />
          <button
            onClick={handleAddStep}
            className="px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
            disabled={!newStepPosition || !newStepOrder}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-600">
          Настройте видимость, инициаторов и маршруты согласования для каждого типа заявок
        </p>
        <button
          onClick={handleSaveSettings}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Save className="w-4 h-4" />
          Сохранить все
        </button>
      </div>

      <div className="space-y-3">
        {settings.requestTypes.map((requestType) => {
          const isExpanded = expandedType === requestType.id;

          return (
            <div
              key={requestType.id}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden"
            >
              {/* Header */}
              <button
                onClick={() => handleToggleExpand(requestType.id)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Settings className="w-5 h-5 text-purple-600" />
                  <span className="text-sm text-gray-900">{requestType.name}</span>
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>

              {/* Content */}
              {isExpanded && (
                <div className="p-4 border-t border-gray-200 space-y-4">
                  {/* Visibility */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Eye className="w-4 h-4 text-purple-600" />
                      <h3 className="text-sm text-gray-900">Видимость подпроцесса</h3>
                    </div>
                    {renderAccessRules(
                      requestType.id,
                      requestType.visibleTo,
                      'visibleTo',
                      'Кто может видеть этот тип заявки'
                    )}
                  </div>

                  {/* Initiators */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <UserPlus className="w-4 h-4 text-purple-600" />
                      <h3 className="text-sm text-gray-900">Инициаторы</h3>
                    </div>
                    {renderAccessRules(
                      requestType.id,
                      requestType.initiators,
                      'initiators',
                      'Кто может создавать эту заявку'
                    )}
                  </div>

                  {/* Approval Route */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <GitBranch className="w-4 h-4 text-purple-600" />
                      <h3 className="text-sm text-gray-900">Маршрут согласования</h3>
                    </div>
                    <ApprovalRouteEditor
                      route={requestType.approvalRoute}
                      onUpdateRoute={(newRoute) => handleUpdateApprovalRoute(requestType.id, newRoute)}
                      availablePositions={positions}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}