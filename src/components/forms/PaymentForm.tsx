import React, { useState } from 'react';
import { Button, Input, Card } from '../ui';
import type { Payment } from '../../types';

interface PaymentFormProps {
  onSubmit: (paymentData: Partial<Payment>) => void;
  onCancel: () => void;
  isLoading?: boolean;
  caseId?: string;
  totalAmount?: number;
}

interface PaymentFormData {
  caseId: string;
  invoiceNumber: string;
  amount: number;
  dueDate: string;
  status: 'pending' | 'partial' | 'paid' | 'overdue';
  paymentMethod: string;
  transactionId: string;
  notes: string;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({
  onSubmit,
  onCancel,
  isLoading = false,
  caseId = '',
  totalAmount = 0,
}) => {
  const [formData, setFormData] = useState<PaymentFormData>({
    caseId,
    invoiceNumber: `INV-${Date.now()}`,
    amount: totalAmount,
    dueDate: '',
    status: 'pending',
    paymentMethod: '',
    transactionId: '',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const paymentMethods = [
    'Bank Transfer',
    'Credit Card',
    'Debit Card',
    'Cash',
    'Check',
    'Wire Transfer',
    'Online Payment',
    'Other',
  ];

  const paymentStatuses = [
    { value: 'pending', label: 'Pending' },
    { value: 'partial', label: 'Partial Payment' },
    { value: 'paid', label: 'Paid' },
    { value: 'overdue', label: 'Overdue' },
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

    if (!formData.caseId.trim()) {
      newErrors.caseId = 'Case ID is required';
    }

    if (!formData.invoiceNumber.trim()) {
      newErrors.invoiceNumber = 'Invoice number is required';
    }

    if (formData.amount <= 0) {
      newErrors.amount = 'Amount must be greater than 0';
    }

    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required';
    }

    if (formData.status === 'paid' && !formData.paymentMethod.trim()) {
      newErrors.paymentMethod = 'Payment method is required for paid payments';
    }

    if (formData.status === 'paid' && !formData.transactionId.trim()) {
      newErrors.transactionId = 'Transaction ID is required for paid payments';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const paymentData: Partial<Payment> = {
      ...formData,
      id: `PAY-${Date.now()}`,
      paidDate: formData.status === 'paid' ? new Date().toISOString() : undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onSubmit(paymentData);
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Payment Information</h3>
        <p className="text-sm text-gray-600 mt-1">Record payment details for a case</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Payment Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Case ID"
            name="caseId"
            value={formData.caseId}
            onChange={handleInputChange}
            error={errors.caseId}
            placeholder="Enter case ID"
            required
          />
          <Input
            label="Invoice Number"
            name="invoiceNumber"
            value={formData.invoiceNumber}
            onChange={handleInputChange}
            error={errors.invoiceNumber}
            placeholder="Enter invoice number"
            required
          />
          <Input
            label="Amount ($)"
            name="amount"
            type="number"
            step="0.01"
            min="0"
            value={formData.amount}
            onChange={handleInputChange}
            error={errors.amount}
            placeholder="Enter payment amount"
            required
          />
          <Input
            label="Due Date"
            name="dueDate"
            type="date"
            value={formData.dueDate}
            onChange={handleInputChange}
            error={errors.dueDate}
            required
          />
        </div>

        {/* Payment Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Payment Status <span className="text-red-500">*</span>
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {paymentStatuses.map(status => (
                <option key={status.value} value={status.value}>{status.label}</option>
              ))}
            </select>
          </div>

          {formData.status === 'paid' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payment Method <span className="text-red-500">*</span>
                </label>
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                    errors.paymentMethod ? 'border-red-500' : ''
                  }`}
                >
                  <option value="">Select payment method</option>
                  {paymentMethods.map(method => (
                    <option key={method} value={method}>{method}</option>
                  ))}
                </select>
                {errors.paymentMethod && (
                  <p className="text-sm text-red-600 mt-1">{errors.paymentMethod}</p>
                )}
              </div>

              <Input
                label="Transaction ID"
                name="transactionId"
                value={formData.transactionId}
                onChange={handleInputChange}
                error={errors.transactionId}
                placeholder="Enter transaction ID"
                required={formData.status === 'paid'}
              />
            </>
          )}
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
            placeholder="Enter any additional notes or payment details..."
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
            Save Payment
          </Button>
        </div>
      </form>
    </Card>
  );
};
