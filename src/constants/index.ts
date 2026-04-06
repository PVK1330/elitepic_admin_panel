export const APP_CONFIG = {
  name: 'CRM Admin Panel',
  version: '1.0.0',
  description: 'Visa Case Management System Admin Panel',
};

export const API_ENDPOINTS = {
  auth: {
    login: '/api/auth/login',
    logout: '/api/auth/logout',
    forgotPassword: '/api/auth/forgot-password',
    resetPassword: '/api/auth/reset-password',
    refreshToken: '/api/auth/refresh-token',
  },
  cases: {
    list: '/api/cases',
    detail: '/api/cases/:id',
    create: '/api/cases',
    update: '/api/cases/:id',
    delete: '/api/cases/:id',
    documents: '/api/cases/:id/documents',
    payments: '/api/cases/:id/payments',
    timeline: '/api/cases/:id/timeline',
  },
  businesses: {
    list: '/api/businesses',
    detail: '/api/businesses/:id',
    create: '/api/businesses',
    update: '/api/businesses/:id',
    delete: '/api/businesses/:id',
    sponsoredWorkers: '/api/businesses/:id/workers',
    complianceDocuments: '/api/businesses/:id/compliance',
  },
  candidates: {
    list: '/api/candidates',
    detail: '/api/candidates/:id',
    create: '/api/candidates',
    update: '/api/candidates/:id',
    delete: '/api/candidates/:id',
  },
  caseworkers: {
    list: '/api/caseworkers',
    detail: '/api/caseworkers/:id',
    create: '/api/caseworkers',
    update: '/api/caseworkers/:id',
    delete: '/api/caseworkers/:id',
    performance: '/api/caseworkers/:id/performance',
  },
  finance: {
    invoices: '/api/finance/invoices',
    payments: '/api/finance/payments',
    receipts: '/api/finance/receipts',
    revenue: '/api/finance/revenue',
    outstanding: '/api/finance/outstanding',
  },
  reports: {
    monthlySummary: '/api/reports/monthly-summary',
    caseworkerPerformance: '/api/reports/caseworker-performance',
    businessRevenue: '/api/reports/business-revenue',
    approvalRefusalRate: '/api/reports/approval-refusal-rate',
    export: '/api/reports/export',
  },
  notifications: {
    list: '/api/notifications',
    markAsRead: '/api/notifications/:id/read',
    settings: '/api/notifications/settings',
  },
  settings: {
    visaTypes: '/api/settings/visa-types',
    caseCategories: '/api/settings/case-categories',
    emailTemplates: '/api/settings/email-templates',
    userRoles: '/api/settings/user-roles',
  },
  audit: {
    logs: '/api/audit/logs',
  },
};

export const VISUAL_CONFIG = {
  colors: {
    primary: '#c8102e',
    secondary: '#004ca5',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
};

export const ROUTES = {
  auth: {
    login: '/login',
    forgotPassword: '/forgot-password',
    resetPassword: '/reset-password',
  },
  dashboard: '/',
  cases: {
    list: '/cases',
    detail: '/cases/:id',
    create: '/cases/create',
  },
  businesses: {
    list: '/businesses',
    detail: '/businesses/:id',
    create: '/businesses/create',
  },
  candidates: {
    list: '/candidates',
    detail: '/candidates/:id',
    create: '/candidates/create',
  },
  caseworkers: {
    list: '/caseworkers',
    detail: '/caseworkers/:id',
    create: '/caseworkers/create',
  },
  finance: {
    overview: '/finance',
    invoices: '/finance/invoices',
    payments: '/finance/payments',
    receipts: '/finance/receipts',
  },
  reports: '/reports',
  notifications: '/notifications',
  settings: '/settings',
  audit: '/audit',
};

export const TABLE_CONFIG = {
  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [10, 25, 50, 100],
  },
  sorting: {
    defaultSortField: 'createdAt',
    defaultSortDirection: 'desc',
  },
};

export const FORM_VALIDATION = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^\+?[\d\s\-\(\)]+$/,
  password: {
    minLength: 8,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: true,
  },
};

export const DATE_FORMATS = {
  display: 'MMM dd, yyyy',
  displayWithTime: 'MMM dd, yyyy HH:mm',
  api: 'yyyy-MM-dd',
  apiWithTime: "yyyy-MM-dd'T'HH:mm:ss.SSSxxx",
};

export const FILE_UPLOAD = {
  maxFileSize: 10 * 1024 * 1024, // 10MB
  allowedTypes: [
    'application/pdf',
    'image/jpeg',
    'image/png',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ],
};

export const NOTIFICATION_TYPES = {
  CASE_OVERDUE: 'case_overdue',
  VISA_EXPIRY: 'visa_expiry',
  LICENCE_EXPIRY: 'licence_expiry',
  MISSING_DOCUMENTS: 'missing_documents',
  PAYMENT_PENDING: 'payment_pending',
  SYSTEM_UPDATE: 'system_update',
};
