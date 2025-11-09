import React from 'react';

interface ProblemCardProps {
  icon: React.ReactNode | string;
  title: string;
  description: string;
  iconBgClass: string;
  iconTextColor: string;
}

const ProblemCard: React.FC<ProblemCardProps> = ({ icon, title, description, iconBgClass, iconTextColor }) => {
  
  const isStringIcon = typeof icon === 'string';

  return (
  
    <div className="bg-white p-6 rounded-2xl shadow-lg flex flex-col items-start space-y-4 h-full transition-transform transform hover:scale-105">
      
      
      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${iconBgClass} ${iconTextColor}`}>
        
     
        {isStringIcon ? (
          <img src={icon as string} alt={title} className="w-6 h-6" />
        ) : (
          <span className="w-6 h-6 fill-none stroke-current">{icon}</span>
        )}
      </div>


      <h3 className="text-lg font-bold text-gray-800">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
};

export default ProblemCard;