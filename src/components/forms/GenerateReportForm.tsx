import React, { useState } from 'react';
import { Button, Input, Card } from '../ui';

interface GenerateReportFormProps {
  onSubmit: (reportData: ReportFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export interface ReportFormData {
  reportName: string;
  reportType: 'cases' | 'financial' | 'caseworker' | 'business' | 'timeline' | 'compliance';
  dateRange: 'today' | 'week' | 'month' | 'quarter' | 'year' | 'custom';
  startDate: string;
  endDate: string;
  format: 'pdf' | 'excel' | 'csv';
  includeCharts: boolean;
  filters: ReportFilters;
  emailReport: boolean;
  emailRecipients: string;
}

interface ReportFilters {
  status?: string[];
  caseworker?: string[];
  business?: string[];
  visaType?: string[];
}

export const GenerateReportForm: React.FC<GenerateReportFormProps> = ({
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState<ReportFormData>({
    reportName: '',
    reportType: 'cases',
    dateRange: 'month',
    startDate: '',
    endDate: '',
    format: 'pdf',
    includeCharts: true,
    filters: {
      status: [],
      caseworker: [],
      business: [],
      visaType: [],
    },
    emailReport: false,
    emailRecipients: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const reportTypes = [
    { value: 'cases', label: 'Case Reports', description: 'Case statistics and processing metrics' },
    { value: 'financial', label: 'Financial Reports', description: 'Revenue, payments, and billing analysis' },
    { value: 'caseworker', label: 'Caseworker Reports', description: 'Performance and workload metrics' },
    { value: 'business', label: 'Business Reports', description: 'Client analytics and business metrics' },
    { value: 'timeline', label: 'Timeline Reports', description: 'Processing time and deadline analysis' },
    { value: 'compliance', label: 'Compliance Reports', description: 'Regulatory compliance and audit reports' },
  ];

  const dateRanges = [
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'year', label: 'This Year' },
    { value: 'custom', label: 'Custom Range' },
  ];

  const formats = [
    { value: 'pdf', label: 'PDF Document' },
    { value: 'excel', label: 'Excel Spreadsheet' },
    { value: 'csv', label: 'CSV File' },
  ];

  const statusOptions = [
    { value: 'new', label: 'New' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'submitted', label: 'Submitted' },
    { value: 'approved', label: 'Approved' },
    { value: 'refused', label: 'Refused' },
    { value: 'completed', label: 'Completed' },
  ];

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

  const handleFilterChange = (filterType: keyof ReportFilters, value: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      filters: {
        ...prev.filters,
        [filterType]: checked 
          ? [...(prev.filters[filterType] || []), value]
          : (prev.filters[filterType] || []).filter(item => item !== value),
      },
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.reportName.trim()) {
      newErrors.reportName = 'Report name is required';
    }

    if (formData.dateRange === 'custom') {
      if (!formData.startDate) {
        newErrors.startDate = 'Start date is required';
      }
      if (!formData.endDate) {
        newErrors.endDate = 'End date is required';
      }
      if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
        newErrors.endDate = 'End date must be after start date';
      }
    }

    if (formData.emailReport && !formData.emailRecipients.trim()) {
      newErrors.emailRecipients = 'Email recipients are required when email report is enabled';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    onSubmit(formData);
  };

  const getDefaultReportName = () => {
    const type = reportTypes.find(t => t.value === formData.reportType)?.label || 'Report';
    const date = new Date().toISOString().split('T')[0];
    return `${type} - ${date}`;
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Generate Report</h3>
        <p className="text-sm text-gray-600 mt-1">Create custom analytical reports</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Report Type */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-4">
            Select Report Type <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reportTypes.map((type) => (
              <div
                key={type.value}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                  formData.reportType === type.value
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setFormData(prev => ({ ...prev, reportType: type.value as any }))}
              >
                <h4 className="font-medium text-gray-900">{type.label}</h4>
                <p className="text-xs text-gray-500 mt-1">{type.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Report Name */}
        <div>
          <Input
            label="Report Name"
            name="reportName"
            value={formData.reportName}
            onChange={handleInputChange}
            error={errors.reportName}
            placeholder={getDefaultReportName()}
            required
          />
        </div>

        {/* Date Range */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-4">Date Range</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {dateRanges.map((range) => (
              <button
                key={range.value}
                type="button"
                className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${
                  formData.dateRange === range.value
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => setFormData(prev => ({ ...prev, dateRange: range.value as any }))}
              >
                {range.label}
              </button>
            ))}
          </div>

          {formData.dateRange === 'custom' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <Input
                label="Start Date"
                name="startDate"
                type="date"
                value={formData.startDate}
                onChange={handleInputChange}
                error={errors.startDate}
                required
              />
              <Input
                label="End Date"
                name="endDate"
                type="date"
                value={formData.endDate}
                onChange={handleInputChange}
                error={errors.endDate}
                required
              />
            </div>
          )}
        </div>

        {/* Filters */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-4">Filters (Optional)</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Case Status</label>
              <div className="space-y-2">
                {statusOptions.map((status) => (
                  <label key={status.value} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.filters.status?.includes(status.value) || false}
                      onChange={(e) => handleFilterChange('status', status.value, e.target.checked)}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700">{status.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Visa Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Visa Type</label>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {visaTypes.map((visaType) => (
                  <label key={visaType} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.filters.visaType?.includes(visaType) || false}
                      onChange={(e) => handleFilterChange('visaType', visaType, e.target.checked)}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700">{visaType}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Output Format */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-4">Output Format</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {formats.map((format) => (
              <label
                key={format.value}
                className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                  formData.format === format.value
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="format"
                  value={format.value}
                  checked={formData.format === format.value}
                  onChange={handleInputChange}
                  className="sr-only"
                />
                <span className="font-medium text-gray-900">{format.label}</span>
              </label>
            ))}
          </div>

          <div className="mt-4 flex items-center">
            <input
              type="checkbox"
              id="includeCharts"
              name="includeCharts"
              checked={formData.includeCharts}
              onChange={handleInputChange}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label htmlFor="includeCharts" className="ml-2 block text-sm text-gray-900">
              Include charts and visualizations
            </label>
          </div>
        </div>

        {/* Email Report */}
        <div>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="emailReport"
              name="emailReport"
              checked={formData.emailReport}
              onChange={handleInputChange}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label htmlFor="emailReport" className="ml-2 block text-sm text-gray-900">
              Email report to recipients
            </label>
          </div>

          {formData.emailReport && (
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Recipients (comma-separated)
              </label>
              <textarea
                name="emailRecipients"
                value={formData.emailRecipients}
                onChange={handleInputChange}
                rows={2}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.emailRecipients ? 'border-red-500' : ''
                }`}
                placeholder="email1@example.com, email2@example.com"
              />
              {errors.emailRecipients && (
                <p className="text-sm text-red-600 mt-1">{errors.emailRecipients}</p>
              )}
            </div>
          )}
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
            Generate Report
          </Button>
        </div>
      </form>
    </Card>
  );
};
