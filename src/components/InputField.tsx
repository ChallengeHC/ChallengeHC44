import React from 'react';


interface InputFieldProps {
  label: string;
  id: string;
  type: 'text' | 'email'; 
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  helperText: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, id, type, value, onChange, helperText }) => {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input 
        type={type} 
        id={id}
        value={value}
        onChange={onChange}
        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500"
        required 
      />
      <p className="mt-1 text-xs text-gray-500">{helperText}</p>
    </div>
  );
};

export default InputField;