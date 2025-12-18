// Request Types Constants
export const REQUEST_TYPES = {
  GUEST_INVITATION: 'guest',
  ROOM_REQUEST: 'room',
  MAINTENANCE: 'maintenance',
  LEAVE: 'leave',
  SOCIAL_LEAVE: 'social-leave',
  SALARY_REFERENCE: 'salary-reference',
  ADVANCE: 'advance',
  PURCHASE: 'purchase',
  SERVICE: 'service',
  CONTRACT: 'contract',
  TIMEOFF: 'timeoff',
  SUPPLIES: 'supplies',
  IT_SUPPORT: 'it-support',
  WORK_REFERENCE: 'work-reference'
} as const;

// User Roles
export const USER_ROLES = {
  CEO: 'CEO',
  IT: 'IT',
  LAWYER: 'Lawyer',
  HR: 'HR',
  ACCOUNTANT: 'Accountant',
  WAREHOUSE: 'Warehouse',
  HEAD: 'Head',
  MAINTENANCE_OFFICER: 'MaintenanceOfficer',
  DEPUTY_DIRECTOR: 'DeputyDirector',
  USER: 'User'
} as const;

// Request Statuses
export const REQUEST_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  COMPLETED: 'completed'
} as const;

// Approval Actions
export const APPROVAL_ACTIONS = {
  SUBMITTED: 'submitted',
  RECEIVED: 'received',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  COMPLETED: 'completed',
  SEND_BACK: 'send_back'
} as const;

