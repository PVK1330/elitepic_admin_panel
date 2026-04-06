import React, { useState } from 'react';
import { Button, Input, Card } from '../ui';
import type { Notification } from '../../types';

interface CreateNotificationFormProps {
  onSubmit: (notificationData: Partial<Notification>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

interface NotificationFormData {
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  priority: 'low' | 'medium' | 'high';
  recipientType: 'all' | 'caseworkers' | 'managers' | 'specific';
  specificUsers: string[];
  caseId?: string;
  businessId?: string;
  sendEmail: boolean;
  scheduledDate?: string;
  isScheduled: boolean;
}

export const CreateNotificationForm: React.FC<CreateNotificationFormProps> = ({
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState<NotificationFormData>({
    title: '',
    message: '',
    type: 'info',
    priority: 'medium',
    recipientType: 'all',
    specificUsers: [],
    sendEmail: false,
    isScheduled: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [newUserInput, setNewUserInput] = useState('');

  const notificationTypes = [
    { value: 'info', label: 'Information', color: 'blue', icon: 'ℹ️' },
    { value: 'success', label: 'Success', color: 'green', icon: '✅' },
    { value: 'warning', label: 'Warning', color: 'yellow', icon: '⚠️' },
    { value: 'error', label: 'Error', color: 'red', icon: '❌' },
  ];

  const priorityLevels = [
    { value: 'low', label: 'Low', color: 'gray' },
    { value: 'medium', label: 'Medium', color: 'blue' },
    { value: 'high', label: 'High', color: 'red' },
  ];

  const recipientTypes = [
    { value: 'all', label: 'All Users', description: 'Send to all system users' },
    { value: 'caseworkers', label: 'Caseworkers Only', description: 'Send to all caseworkers' },
    { value: 'managers', label: 'Managers Only', description: 'Send to all managers' },
    { value: 'specific', label: 'Specific Users', description: 'Send to selected users' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const addSpecificUser = () => {
    if (newUserInput.trim() && !formData.specificUsers.includes(newUserInput.trim())) {
      setFormData(prev => ({
        ...prev,
        specificUsers: [...prev.specificUsers, newUserInput.trim()],
      }));
      setNewUserInput('');
    }
  };

  const removeSpecificUser = (user: string) => {
    setFormData(prev => ({
      ...prev,
      specificUsers: prev.specificUsers.filter(u => u !== user),
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Notification title is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Notification message is required';
    }

    if (formData.recipientType === 'specific' && formData.specificUsers.length === 0) {
      newErrors.specificUsers = 'At least one recipient is required';
    }

    if (formData.isScheduled && !formData.scheduledDate) {
      newErrors.scheduledDate = 'Scheduled date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const notificationData: Partial<Notification> = {
      id: `NOTIF-${Date.now()}`,
      title: formData.title,
      message: formData.message,
      type: formData.type,
      priority: formData.priority,
      isRead: false,
      caseId: formData.caseId || undefined,
      businessId: formData.businessId || undefined,
      createdAt: formData.isScheduled ? formData.scheduledDate! : new Date().toISOString(),
    };

    onSubmit(notificationData);
  };

  return (
    <Card className="max-w-3xl mx-auto">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Create Notification</h3>
        <p className="text-sm text-gray-600 mt-1">Send notifications to system users</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Notification Type & Priority */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-3">
              Notification Type <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {notificationTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, type: type.value as any }))}
                  className={`flex items-center p-3 border-2 rounded-lg transition-colors ${
                    formData.type === type.value
                      ? `border-${type.color}-500 bg-${type.color}-50`
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="mr-2">{type.icon}</span>
                  <span className="text-sm font-medium">{type.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-3">
              Priority Level <span className="text-red-500">*</span>
            </label>
            <div className="space-y-2">
              {priorityLevels.map((priority) => (
                <button
                  key={priority.value}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, priority: priority.value as any }))}
                  className={`w-full flex items-center justify-between p-3 border-2 rounded-lg transition-colors ${
                    formData.priority === priority.value
                      ? `border-${priority.color}-500 bg-${priority.color}-50`
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="text-sm font-medium">{priority.label}</span>
                  {formData.priority === priority.value && (
                    <svg className="h-5 w-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Notification Content */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-4">Notification Content</h4>
          <div className="space-y-4">
            <Input
              label="Title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              error={errors.title}
              placeholder="Enter notification title"
              required
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.message ? 'border-red-500' : ''
                }`}
                placeholder="Enter notification message..."
                required
              />
              {errors.message && (
                <p className="text-sm text-red-600 mt-1">{errors.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Recipients */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-4">Recipients</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recipientTypes.map((recipientType) => (
              <div
                key={recipientType.value}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                  formData.recipientType === recipientType.value
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setFormData(prev => ({ ...prev, recipientType: recipientType.value as any }))}
              >
                <div className="flex items-center">
                  <input
                    type="radio"
                    name="recipientType"
                    value={recipientType.value}
                    checked={formData.recipientType === recipientType.value}
                    onChange={() => {}}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                  />
                  <label className="ml-2 block text-sm font-medium text-gray-900">
                    {recipientType.label}
                  </label>
                </div>
                <p className="text-xs text-gray-500 mt-1 ml-6">{recipientType.description}</p>
              </div>
            ))}
          </div>

          {formData.recipientType === 'specific' && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Add Recipients
              </label>
              <div className="flex space-x-2">
                <Input
                  value={newUserInput}
                  onChange={(e) => setNewUserInput(e.target.value)}
                  placeholder="Enter user ID or email"
                  className="flex-1"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={addSpecificUser}
                >
                  Add
                </Button>
              </div>
              {errors.specificUsers && (
                <p className="text-sm text-red-600 mt-1">{errors.specificUsers}</p>
              )}
              
              {formData.specificUsers.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {formData.specificUsers.map((user) => (
                    <span
                      key={user}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-800"
                    >
                      {user}
                      <button
                        type="button"
                        onClick={() => removeSpecificUser(user)}
                        className="ml-2 text-primary-600 hover:text-primary-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Related Entities */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-4">Related To (Optional)</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Case ID"
              name="caseId"
              value={formData.caseId || ''}
              onChange={handleInputChange}
              placeholder="Enter related case ID"
            />
            <Input
              label="Business ID"
              name="businessId"
              value={formData.businessId || ''}
              onChange={handleInputChange}
              placeholder="Enter related business ID"
            />
          </div>
        </div>

        {/* Delivery Options */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-4">Delivery Options</h4>
          
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="sendEmail"
                name="sendEmail"
                checked={formData.sendEmail}
                onChange={handleInputChange}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label htmlFor="sendEmail" className="ml-2 block text-sm text-gray-900">
                Also send as email notification
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="isScheduled"
                name="isScheduled"
                checked={formData.isScheduled}
                onChange={handleInputChange}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label htmlFor="isScheduled" className="ml-2 block text-sm text-gray-900">
                Schedule for later delivery
              </label>
            </div>

            {formData.isScheduled && (
              <div className="ml-6">
                <Input
                  label="Scheduled Date & Time"
                  name="scheduledDate"
                  type="datetime-local"
                  value={formData.scheduledDate || ''}
                  onChange={handleInputChange}
                  error={errors.scheduledDate}
                  required
                />
              </div>
            )}
          </div>
        </div>

        {/* Preview */}
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Preview</h4>
          <div className={`p-3 rounded-lg border-l-4 ${
            formData.type === 'info' ? 'bg-blue-50 border-blue-400' :
            formData.type === 'success' ? 'bg-green-50 border-green-400' :
            formData.type === 'warning' ? 'bg-yellow-50 border-yellow-400' :
            'bg-red-50 border-red-400'
          }`}>
            <div className="flex items-start">
              <span className="mr-2">
                {notificationTypes.find(t => t.value === formData.type)?.icon}
              </span>
              <div>
                <h5 className="font-medium text-gray-900">
                  {formData.title || 'Notification Title'}
                </h5>
                <p className="text-sm text-gray-600 mt-1">
                  {formData.message || 'Notification message will appear here...'}
                </p>
                <div className="flex items-center mt-2 space-x-4 text-xs text-gray-500">
                  <span className={`px-2 py-0.5 rounded ${
                    formData.priority === 'high' ? 'bg-red-100 text-red-800' :
                    formData.priority === 'medium' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {priorityLevels.find(p => p.value === formData.priority)?.label} Priority
                  </span>
                  {formData.isScheduled && (
                    <span>Scheduled: {formData.scheduledDate || 'Not set'}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            loading={isLoading}
            disabled={isLoading}
          >
            {formData.isScheduled ? 'Schedule Notification' : 'Send Notification'}
          </Button>
        </div>
      </form>
    </Card>
  );
};
