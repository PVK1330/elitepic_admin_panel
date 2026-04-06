import React from 'react';
import { Card } from '../ui';

interface SimpleChartProps {
  title: string;
  data: Array<{ label: string; value: number }>;
  color?: string;
  height?: number;
}

export const SimpleChart: React.FC<SimpleChartProps> = ({
  title,
  data,
  color = '#c8102e',
  height = 200,
}) => {
  const maxValue = Math.max(...data.map(d => d.value));
  
  return (
    <Card>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
        <div style={{ height }}>
          <div className="h-full flex items-end space-x-2">
            {data.map((item, index) => (
              <div
                key={index}
                className="flex-1 flex flex-col items-center"
                style={{ height: '100%' }}
              >
                <div
                  className="w-full rounded-t-md transition-all duration-300 hover:opacity-80"
                  style={{
                    backgroundColor: color,
                    height: `${(item.value / maxValue) * 100}%`,
                    minHeight: '4px',
                  }}
                />
                <span className="text-xs text-gray-600 mt-2 text-center">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};
