
import React, { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', id, ...rest }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
            {label}{rest.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`w-full px-3.5 py-2.5 border rounded-xl text-sm outline-none transition-colors
            focus:ring-2 focus:ring-blue-500 focus:border-transparent
            ${error ? 'border-red-400 bg-red-50' : 'border-gray-300 hover:border-gray-400 bg-white'}
            ${className}`}
          {...rest}
        />
        {error && (
          <p className="text-xs text-red-600 flex items-center gap-1">
            <span>⚠</span>{error}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';
export default Input;
