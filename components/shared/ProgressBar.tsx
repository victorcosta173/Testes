
import React from 'react';

interface ProgressBarProps {
  value: number;
  color?: 'blue' | 'green' | 'yellow';
  size?: 'sm' | 'md';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ value, color = 'blue', size = 'md' }) => {
  const colorClasses = {
    blue: 'bg-sesan-blue',
    green: 'bg-sesan-green',
    yellow: 'bg-sesan-gold',
  };

  const sizeClasses = {
    sm: 'h-1.5',
    md: 'h-2.5',
  };

  const clampedValue = Math.min(Math.max(value, 0), 100);

  return (
    <div className={`w-full bg-gray-200 rounded-full ${sizeClasses[size]}`}>
      <div
        className={`${colorClasses[color]} ${sizeClasses[size]} rounded-full transition-all duration-500`}
        style={{ width: `${clampedValue}%` }}
      ></div>
    </div>
  );
};
