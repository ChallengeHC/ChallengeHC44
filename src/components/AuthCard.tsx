import React from "react";

interface AuthCardProps {
  children: React.ReactNode;
}

function AuthCard({ children }: AuthCardProps) {
  return (
    <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-lg w-full max-w-md"> {/* novo */}
      {children}
    </div>
  );
}

export default AuthCard; 
