// Types for Admin Settings
export interface AccessRule {
  type: 'user' | 'position';
  value: string; // email for user, position name for position
}

export interface RequestTypeSettings {
  id: string;
  name: string;
  // Who can see this request type
  visibleTo: AccessRule[];
  // Who can initiate this request
  initiators: AccessRule[];
  // Approval route configuration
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

// Default settings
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
  },
  {
    id: 'it-support',
    name: 'IT-поддержка',
    visibleTo: [{ type: 'position', value: 'all' }],
    initiators: [{ type: 'position', value: 'all' }],
    approvalRoute: [
      { position: 'IT Специалист', order: 1, required: true }
    ]
  }
];

// LocalStorage keys
const SETTINGS_KEY = 'admin_settings';

// Get settings from localStorage or return defaults
export const getAdminSettings = (): AdminSettings => {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading admin settings:', error);
  }
  
  // Return default settings
  return {
    requestTypes: defaultRequestTypes
  };
};

// Save settings to localStorage
export const saveAdminSettings = (settings: AdminSettings): void => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving admin settings:', error);
  }
};

// Get settings for a specific request type
export const getRequestTypeSettings = (requestTypeId: string): RequestTypeSettings | undefined => {
  const settings = getAdminSettings();
  return settings.requestTypes.find(rt => rt.id === requestTypeId);
};

// Update settings for a specific request type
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

// Check if user can see a request type
export const canUserSeeRequestType = (requestTypeId: string, userEmail: string, userPosition: string): boolean => {
  const settings = getRequestTypeSettings(requestTypeId);
  if (!settings) return true; // Default to visible if no settings
  
  // Check if visible to all
  if (settings.visibleTo.some(rule => rule.type === 'position' && rule.value === 'all')) {
    return true;
  }
  
  // Check specific user
  if (settings.visibleTo.some(rule => rule.type === 'user' && rule.value === userEmail)) {
    return true;
  }
  
  // Check position
  if (settings.visibleTo.some(rule => rule.type === 'position' && rule.value === userPosition)) {
    return true;
  }
  
  return false;
};

// Check if user can initiate a request type
export const canUserInitiateRequest = (requestTypeId: string, userEmail: string, userPosition: string): boolean => {
  const settings = getRequestTypeSettings(requestTypeId);
  if (!settings) return true; // Default to allowed if no settings
  
  // Check if all can initiate
  if (settings.initiators.some(rule => rule.type === 'position' && rule.value === 'all')) {
    return true;
  }
  
  // Check specific user
  if (settings.initiators.some(rule => rule.type === 'user' && rule.value === userEmail)) {
    return true;
  }
  
  // Check position
  if (settings.initiators.some(rule => rule.type === 'position' && rule.value === userPosition)) {
    return true;
  }
  
  return false;
};

// Get approval route for a request type
export const getApprovalRoute = (requestTypeId: string): ApprovalRouteStep[] => {
  const settings = getRequestTypeSettings(requestTypeId);
  if (!settings) return [];
  
  return settings.approvalRoute.sort((a, b) => a.order - b.order);
};

// Reset settings to defaults
export const resetAdminSettings = (): void => {
  saveAdminSettings({
    requestTypes: defaultRequestTypes
  });
};