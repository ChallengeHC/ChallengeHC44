import React from "react"; 

interface AuthTitleProps {
  title: string;
  subtitle?: string; 
}

function AuthTitle({ title, subtitle }: AuthTitleProps) {
  return (
    <div className="text-center mb-4"> 
      <h1 className="text-3xl font-bold text-sky-800 drop-shadow-sm"> 
        {title}
      </h1>

      {subtitle && ( 
        <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
      )}
    </div>
  );
}

export default AuthTitle; 
