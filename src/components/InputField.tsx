import React from 'react';


interface InputFieldProps {
  label: string;
  id: string;
  type: 'text' | 'email' | 'password'; 
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  helperText: string;
  variant?: 'light' | 'dark';
}

const InputField: React.FC<InputFieldProps> = ({ label, id, type, value, onChange, helperText, variant = 'light', }) => {
const baseClasses =
    'mt-1 block w-full px-3 py-2 rounded-md shadow-sm focus:outline-none focus:ring-2'; 
  const styles =
    variant === 'dark'
      ? 'bg-white/20 text-white placeholder-gray-300 border-none focus:ring-purple-400' 
      : 'border border-gray-300 focus:ring-sky-500 focus:border-sky-500 text-gray-800';

  return (
    <div>
      <label
        htmlFor={id}
        className={`block text-sm font-medium ${
          variant === 'dark' ? 'text-white' : 'text-gray-700' 
        }`}
      >
        {label}
      </label>

      <input
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        className={`${baseClasses} ${styles}`} 
        required
      />

      {helperText && ( 
        <p
          className={`mt-1 text-xs ${
            variant === 'dark' ? 'text-gray-300' : 'text-gray-500' 
          }`}
        >
          {helperText}
        </p>
      )}
    </div>
  );
};

export default InputField;