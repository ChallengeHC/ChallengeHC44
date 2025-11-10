import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string; 
  to?: string;   
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  type?: "button" | "submit"; 
  fullWidth?: boolean;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  href,
  to,
  variant = 'primary',
  className,
  type = "button", 
  fullWidth = false, 
  disabled = false,
}) => {
  const baseClasses =
    'font-bold py-3 px-8 rounded-lg transition-colors duration-300 shadow-md text-lg focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variantClasses = {
    primary: 'bg-sky-500 hover:bg-sky-600 text-white border border-sky-500 focus:ring-sky-500',
    secondary: 'bg-white text-sky-600 border border-sky-500 hover:bg-sky-50 focus:ring-sky-500',
    outline: 'bg-transparent border-2 border-sky-500 text-sky-500 hover:bg-sky-600 hover:text-white focus:ring-sky-500',
  };
  const widthClass = fullWidth ? "w-full" : "";

  const disabledClasses = disabled
    ? 'opacity-50 cursor-not-allowed hover:bg-blue-600'
    : '';

  const allClasses = `${baseClasses} ${variantClasses[variant]} ${className || ''}`;

  if (to) {
    return (
      <Link 
        to={to} 
        className={allClasses} 
        onClick={onClick}
      >
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a 
        href={href} 
        className={allClasses} 
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type} 
      className={`${allClasses} ${widthClass} ${disabledClasses}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;