// User Types
export interface User {
  id: string;
  email: string;
  fullName: string;
  position: string;
  department: string;
  phone: string;
  office: string;
  password?: string;
  role?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserCreateInput {
  email: string;
  fullName: string;
  position: string;
  department: string;
  phone: string;
  office: string;
  password: string;
}

export interface UserUpdateInput {
  fullName?: string;
  position?: string;
  department?: string;
  phone?: string;
  office?: string;
}

// Request Types
export type RequestStatus = 'pending' | 'approved' | 'rejected' | 'completed';
export type RequestPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Request {
  id: string;
  type: string;
  typeId: string;
  date: string;
  status: RequestStatus;
  priority?: RequestPriority;
  category?: string;
  details: Record<string, any>;
  createdBy: string;
  approver?: string;
  approvalHistory: ApprovalStep[];
  attachments?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface RequestCreateInput {
  type: string;
  typeId: string;
  details: Record<string, any>;
  priority?: RequestPriority;
  category?: string;
  attachments?: string[];
}

export interface RequestUpdateInput {
  details?: Record<string, any>;
  status?: RequestStatus;
  priority?: RequestPriority;
}

// Approval Types
export type ApprovalAction = 'submitted' | 'received' | 'approved' | 'rejected' | 'completed' | 'send_back';

export interface ApprovalStep {
  id: string;
  timestamp: string;
  action: ApprovalAction;
  performedBy?: string;
  performedById?: string;
  position?: string;
  comment?: string;
  attachments?: string[];
}

export interface ApprovalRouteStep {
  id: string;
  position: string;
  order: number;
  required: boolean;
  actions?: string[];
}

export interface ApprovalRoute {
  id: string;
  requestTypeId: string;
  requestTypeName: string;
  steps: ApprovalRouteStep[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ApprovalActionInput {
  action: 'approve' | 'reject' | 'send_back' | 'completed' | 'paid' | 'in_stock' | 'out_of_stock' | 'send_to_director' | 'send_to_lawyer' | 'send_to_maintenance' | 'goods_arrived' | 'service_completed';
  comment?: string;
  attachments?: string[];
}

// Notification Types
export type NotificationType = 'approved' | 'pending' | 'completed' | 'rejected';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  description: string;
  requestId?: string;
  read: boolean;
  createdAt: Date;
}

export interface NotificationCreateInput {
  userId: string;
  type: NotificationType;
  title: string;
  description: string;
  requestId?: string;
}

// Request Type
export interface RequestType {
  id: string;
  name: string;
  nameRu: string;
  nameKz: string;
  description?: string;
  category: string;
  icon?: string;
  enabled: boolean;
  requiresApproval: boolean;
  approvalRouteId?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Analytics Types
export interface DashboardStats {
  totalRequests: number;
  pendingRequests: number;
  approvedRequests: number;
  rejectedRequests: number;
  completedRequests: number;
  completionRate: number;
}

export interface DepartmentStats {
  department: string;
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  completed: number;
}

export interface RequestTypeStats {
  requestType: string;
  count: number;
  status: RequestStatus;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Auth Types
export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput extends UserCreateInput {}

export interface AuthResponse {
  user: Omit<User, 'password'>;
  token: string;
  refreshToken?: string;
}

export interface JwtPayload {
  userId: string;
  email: string;
  role?: string;
  iat?: number;
  exp?: number;
}

