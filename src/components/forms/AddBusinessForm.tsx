import React, { useState } from 'react';
import { Button, Input, Card } from '../ui';
import type { Business } from '../../types';

interface AddBusinessFormProps {
  onSubmit: (businessData: Partial<Business>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

interface BusinessFormData {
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
  riskIndicator: 'low' | 'medium' | 'high';
}

export const AddBusinessForm: React.FC<AddBusinessFormProps> = ({
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState<BusinessFormData>({
    name: '',
    licenceNumber: '',
    licenceStatus: 'pending',
    licenceExpiryDate: '',
    address: '',
    city: '',
    country: '',
    contactPerson: '',
    contactEmail: '',
    contactPhone: '',
    riskIndicator: 'medium',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const licenceStatuses = [
    { value: 'active', label: 'Active' },
    { value: 'expired', label: 'Expired' },
    { value: 'suspended', label: 'Suspended' },
    { value: 'pending', label: 'Pending' },
  ];

  const riskLevels = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Business name is required';
    }

    if (!formData.licenceNumber.trim()) {
      newErrors.licenceNumber = 'Licence number is required';
    }

    if (!formData.licenceExpiryDate) {
      newErrors.licenceExpiryDate = 'Licence expiry date is required';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.country.trim()) {
      newErrors.country = 'Country is required';
    }

    if (!formData.contactPerson.trim()) {
      newErrors.contactPerson = 'Contact person is required';
    }

    if (!formData.contactEmail.trim()) {
      newErrors.contactEmail = 'Contact email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail)) {
      newErrors.contactEmail = 'Please enter a valid email address';
    }

    if (!formData.contactPhone.trim()) {
      newErrors.contactPhone = 'Contact phone is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const businessData: Partial<Business> = {
      ...formData,
      id: `BUS-${Date.now()}`,
      activeCases: 0,
      totalRevenue: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onSubmit(businessData);
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Add New Business</h3>
        <p className="text-sm text-gray-600 mt-1">Register a new sponsoring business</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Basic Information */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-4">Basic Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Business Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              error={errors.name}
              placeholder="Enter business legal name"
              required
            />
            <Input
              label="Licence Number"
              name="licenceNumber"
              value={formData.licenceNumber}
              onChange={handleInputChange}
              error={errors.licenceNumber}
              placeholder="Enter business licence number"
              required
            />
          </div>
        </div>

        {/* Licence Information */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-4">Licence Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Licence Status <span className="text-red-500">*</span>
              </label>
              <select
                name="licenceStatus"
                value={formData.licenceStatus}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {licenceStatuses.map(status => (
                  <option key={status.value} value={status.value}>{status.label}</option>
                ))}
              </select>
            </div>
            <Input
              label="Licence Expiry Date"
              name="licenceExpiryDate"
              type="date"
              value={formData.licenceExpiryDate}
              onChange={handleInputChange}
              error={errors.licenceExpiryDate}
              required
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Risk Indicator <span className="text-red-500">*</span>
              </label>
              <select
                name="riskIndicator"
                value={formData.riskIndicator}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {riskLevels.map(risk => (
                  <option key={risk.value} value={risk.value}>{risk.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Address Information */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-4">Address Information</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Street Address <span className="text-red-500">*</span>
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                rows={2}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.address ? 'border-red-500' : ''
                }`}
                placeholder="Enter street address"
                required
              />
              {errors.address && (
                <p className="text-sm text-red-600 mt-1">{errors.address}</p>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="City"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                error={errors.city}
                placeholder="Enter city"
                required
              />
              <Input
                label="Country"
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                error={errors.country}
                placeholder="Enter country"
                required
              />
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-4">Contact Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Input
              label="Contact Person"
              name="contactPerson"
              value={formData.contactPerson}
              onChange={handleInputChange}
              error={errors.contactPerson}
              placeholder="Enter contact person name"
              required
            />
            <Input
              label="Contact Email"
              name="contactEmail"
              type="email"
              value={formData.contactEmail}
              onChange={handleInputChange}
              error={errors.contactEmail}
              placeholder="Enter contact email"
              required
            />
            <Input
              label="Contact Phone"
              name="contactPhone"
              type="tel"
              value={formData.contactPhone}
              onChange={handleInputChange}
              error={errors.contactPhone}
              placeholder="Enter contact phone number"
              required
            />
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
            Create Business
          </Button>
        </div>
      </form>
    </Card>
  );
};
