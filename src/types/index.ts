export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'caseworker' | 'manager';
  avatar?: string;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface Case {
  id: string;
  caseId: string;
  candidateId: string;
  candidateName: string;
  businessId: string;
  businessName: string;
  visaType: string;
  assignedCaseworkerId: string;
  assignedCaseworkerName: string;
  status: 'new' | 'in_progress' | 'submitted' | 'approved' | 'refused' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  targetSubmissionDate: string;
  actualSubmissionDate?: string;
  paymentStatus: 'pending' | 'partial' | 'paid' | 'overdue';
  totalAmount: number;
  paidAmount: number;
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export interface Business {
  id: string;
  name: string;
  licenceNumber: string;
  licenceStatus: 'active' | 'expired' | 'suspended' | 'pending';
  licenceExpiryDate: string;
  address: string;
  city: string;
  country: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  activeCases: number;
  totalRevenue: number;
  riskIndicator: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
}

export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  passportNumber: string;
  nationality: string;
  currentVisaType?: string;
  visaExpiryDate?: string;
  address: string;
  city: string;
  country: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Document {
  id: string;
  caseId: string;
  name: string;
  type: string;
  status: 'pending' | 'uploaded' | 'verified' | 'rejected';
  uploadDate?: string;
  expiryDate?: string;
  uploadedBy?: string;
  fileUrl?: string;
  notes?: string;
}

export interface Payment {
  id: string;
  caseId: string;
  invoiceNumber: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'pending' | 'partial' | 'paid' | 'overdue';
  paymentMethod?: string;
  transactionId?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  priority: 'low' | 'medium' | 'high';
  isRead: boolean;
  userId?: string;
  caseId?: string;
  businessId?: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  entityType: string;
  entityId: string;
  oldValues?: Record<string, any>;
  newValues?: Record<string, any>;
  ipAddress: string;
  userAgent: string;
  createdAt: string;
}

export interface DashboardStats {
  totalActiveCases: number;
  casesDueSoon: number;
  overdueCases: number;
  completedCasesMonthly: number;
  revenueCollectedMonthly: number;
  outstandingPayments: number;
  caseTrends: Array<{ month: string; cases: number }>;
  revenueTrends: Array<{ month: string; revenue: number }>;
  caseworkerWorkload: Array<{
    caseworkerId: string;
    caseworkerName: string;
    activeCases: number;
    overdueCases: number;
  }>;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface ResetPasswordData {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}
