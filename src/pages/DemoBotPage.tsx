import React from 'react';
import ChatbotDemo from '../components/ChatbotDemo';



const DemoBotPage: React.FC = () => {
  return (

    <div className="flex justify-center items-center h-full px-4 pt-20">
      <div className="w-full max-w-4xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">
            Demonstração do Chatbot
          </h1>
          <p className="text-lg text-gray-600 mt-2">
            Experimente o fluxo de atendimento que nosso bot oferece aos pacientes do HC.
          </p>
        </header>

        <ChatbotDemo />
      </div>
    </div>
  );
};

export default DemoBotPage;