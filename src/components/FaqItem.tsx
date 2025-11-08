import React, { useState } from 'react';

interface FaqItemProps {
  question: string;
  answer: string;
}

const FaqItem: React.FC<FaqItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);


  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <button
        onClick={toggleOpen}
        className="w-full flex justify-between items-center text-left p-6 focus:outline-none"
      >
        <h3 className="text-lg font-semibold text-gray-800">{question}</h3>
        <svg
          className={`w-5 h-5 text-gray-500 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

  
      {isOpen && (
        <div className="px-6 pb-6 text-gray-600 border-t border-gray-200">
          <p className="mt-4">{answer}</p>
        </div>
      )}
    </div>
  );
};

export default FaqItem;