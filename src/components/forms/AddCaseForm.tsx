import React, { useState } from 'react';
import { Button, Input, Card } from '../ui';
import type { Case } from '../../types';

interface AddCaseFormProps {
  onSubmit: (caseData: Partial<Case>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

interface CaseFormData {
  candidateId: string;
  candidateName: string;
  businessId: string;
  businessName: string;
  visaType: string;
  assignedCaseworkerId: string;
  assignedCaseworkerName: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  targetSubmissionDate: string;
  totalAmount: number;
  notes: string;
}

export const AddCaseForm: React.FC<AddCaseFormProps> = ({
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState<CaseFormData>({
    candidateId: '',
    candidateName: '',
    businessId: '',
    businessName: '',
    visaType: '',
    assignedCaseworkerId: '',
    assignedCaseworkerName: '',
    priority: 'medium',
    targetSubmissionDate: '',
    totalAmount: 0,
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const visaTypes = [
    'H-1B',
    'L-1A',
    'L-1B',
    'O-1',
    'E-2',
    'TN',
    'H-2B',
    'B-1/B-2',
    'F-1',
    'J-1',
  ];

  const priorityLevels = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'urgent', label: 'Urgent' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.candidateName.trim()) {
      newErrors.candidateName = 'Candidate name is required';
    }

    if (!formData.businessName.trim()) {
      newErrors.businessName = 'Business name is required';
    }

    if (!formData.visaType) {
      newErrors.visaType = 'Visa type is required';
    }

    if (!formData.assignedCaseworkerName.trim()) {
      newErrors.assignedCaseworkerName = 'Caseworker name is required';
    }

    if (!formData.targetSubmissionDate) {
      newErrors.targetSubmissionDate = 'Target submission date is required';
    }

    if (formData.totalAmount <= 0) {
      newErrors.totalAmount = 'Total amount must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const caseData: Partial<Case> = {
      ...formData,
      caseId: `CAS-${Date.now()}`,
      status: 'new',
      paymentStatus: 'pending',
      paidAmount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onSubmit(caseData);
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Add New Case</h3>
        <p className="text-sm text-gray-600 mt-1">Create a new visa case application</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Candidate Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-md font-medium text-gray-900 mb-4">Candidate Information</h4>
            <div className="space-y-4">
              <Input
                label="Candidate Name"
                name="candidateName"
                value={formData.candidateName}
                onChange={handleInputChange}
                error={errors.candidateName}
                placeholder="Enter candidate full name"
                required
              />
              <Input
                label="Candidate ID"
                name="candidateId"
                value={formData.candidateId}
                onChange={handleInputChange}
                placeholder="Enter candidate ID (optional)"
              />
            </div>
          </div>

          {/* Business Information */}
          <div>
            <h4 className="text-md font-medium text-gray-900 mb-4">Business Information</h4>
            <div className="space-y-4">
              <Input
                label="Business Name"
                name="businessName"
                value={formData.businessName}
                onChange={handleInputChange}
                error={errors.businessName}
                placeholder="Enter sponsoring business name"
                required
              />
              <Input
                label="Business ID"
                name="businessId"
                value={formData.businessId}
                onChange={handleInputChange}
                placeholder="Enter business ID (optional)"
              />
            </div>
          </div>
        </div>

        {/* Case Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Visa Type <span className="text-red-500">*</span>
            </label>
            <select
              name="visaType"
              value={formData.visaType}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                errors.visaType ? 'border-red-500' : ''
              }`}
              required
            >
              <option value="">Select visa type</option>
              {visaTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.visaType && (
              <p className="text-sm text-red-600 mt-1">{errors.visaType}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Priority Level <span className="text-red-500">*</span>
            </label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {priorityLevels.map(level => (
                <option key={level.value} value={level.value}>{level.label}</option>
              ))}
            </select>
          </div>

          <Input
            label="Target Submission Date"
            name="targetSubmissionDate"
            type="date"
            value={formData.targetSubmissionDate}
            onChange={handleInputChange}
            error={errors.targetSubmissionDate}
            required
          />
        </div>

        {/* Caseworker Assignment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Assigned Caseworker Name"
            name="assignedCaseworkerName"
            value={formData.assignedCaseworkerName}
            onChange={handleInputChange}
            error={errors.assignedCaseworkerName}
            placeholder="Enter caseworker name"
            required
          />
          <Input
            label="Caseworker ID"
            name="assignedCaseworkerId"
            value={formData.assignedCaseworkerId}
            onChange={handleInputChange}
            placeholder="Enter caseworker ID (optional)"
          />
        </div>

        {/* Financial Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Total Amount ($)"
            name="totalAmount"
            type="number"
            step="0.01"
            min="0"
            value={formData.totalAmount}
            onChange={handleInputChange}
            error={errors.totalAmount}
            placeholder="Enter total amount"
            required
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Additional Notes
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="Enter any additional notes or comments..."
          />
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
            Create Case
          </Button>
        </div>
      </form>
    </Card>
  );
};
