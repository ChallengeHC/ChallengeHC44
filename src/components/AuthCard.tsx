import React from "react";

interface AuthCardProps {
  children: React.ReactNode;
  className?: string;
}

function AuthCard({ children, className = "" }: AuthCardProps) {
  return (
    <div className={`bg-sky-200 rounded-2xl shadow-lg mx-auto w-full max-w-2xl p-12 ${className}`}
    > 
      {children}
    </div>
  );
}

export default AuthCard; 
