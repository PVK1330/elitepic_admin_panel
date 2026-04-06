import React from 'react';
import { Card } from '../ui';
import { clsx } from '../../utils/clsx';

interface KPICardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
    period: string;
  };
  icon?: React.ReactNode;
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  loading?: boolean;
  onClick?: () => void;
}

export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  change,
  icon,
  color = 'primary',
  loading = false,
  onClick,
}) => {
  const colorClasses = {
    primary: 'text-primary-600 bg-primary-100',
    secondary: 'text-secondary-600 bg-secondary-100',
    success: 'text-green-600 bg-green-100',
    warning: 'text-yellow-600 bg-yellow-100',
    error: 'text-red-600 bg-red-100',
  };

  return (
    <Card
      className={clsx(
        'relative overflow-hidden transition-all duration-200 hover:shadow-lg',
        onClick && 'cursor-pointer hover:scale-105'
      )}
      onClick={onClick}
    >
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              {loading ? (
                <div className="h-8 w-24 bg-gray-200 rounded animate-pulse"></div>
              ) : (
                value
              )}
            </p>
            {change && (
              <div className="flex items-center mt-2">
                <span
                  className={clsx(
                    'text-sm font-medium',
                    change.type === 'increase' ? 'text-green-600' : 'text-red-600'
                  )}
                >
                  {change.type === 'increase' ? '↑' : '↓'} {Math.abs(change.value)}%
                </span>
                <span className="text-sm text-gray-500 ml-2">{change.period}</span>
              </div>
            )}
          </div>
          {icon && (
            <div
              className={clsx(
                'p-3 rounded-lg',
                colorClasses[color]
              )}
            >
              {icon}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};
