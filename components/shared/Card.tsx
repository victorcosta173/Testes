
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-white rounded-xl shadow-md overflow-hidden ${className}`}>
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};

export const CardHeader: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className }) => {
    return <div className={`flex items-center justify-between mb-4 ${className}`}>{children}</div>;
}

export const CardTitle: React.FC<{ children: React.ReactNode; }> = ({ children }) => {
    return <h3 className="text-lg font-semibold text-gray-800">{children}</h3>
}
