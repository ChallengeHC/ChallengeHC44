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
}) => {
  const baseClasses =
    "font-bold py-3 px-8 rounded-full transition-colors duration-300 shadow-md text-lg";

  const variantClasses = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white border border-blue-600",
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
    outline: 'bg-transparent border-2 border-hc-blue text-hc-blue hover:bg-hc-blue hover:text-white',
  };

  const widthClass = fullWidth ? "w-full" : "";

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
    <button type="button" className={allClasses} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;