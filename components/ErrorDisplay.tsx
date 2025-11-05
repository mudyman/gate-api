import React from 'react';

interface ErrorDisplayProps {
  title: string;
  message: string;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ title, message }) => (
  <div className="mt-6 bg-red-900/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg relative" role="alert">
    <strong className="font-bold text-red-100">{title}</strong>
    <div className="block sm:inline mt-2 sm:mt-0 sm:ml-2">{message}</div>
  </div>
);

export default ErrorDisplay;
