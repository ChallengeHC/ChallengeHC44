import React from "react";

interface AuthCardProps {
  children: React.ReactNode;
}

function AuthCard({ children }: AuthCardProps) {
  return (
    <div className="bg-sky-200 p-8 rounded-2xl shadow-lg max-w-2xl mx-auto"> 
      {children}
    </div>
  );
}

export default AuthCard; 
