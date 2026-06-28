"use client";

import React from 'react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  label: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps, label }) => {
  const percentage = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <span className="text-lg font-medium text-gray-700 dark:text-gray-300">
        {label}
      </span>
      <div className="w-full max-w-xs h-1.5 bg-gold/30 dark:bg-gold/20 rounded-full overflow-hidden flex">
        <div 
          className="h-full bg-petrol dark:bg-gold transition-all duration-500 ease-in-out rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
