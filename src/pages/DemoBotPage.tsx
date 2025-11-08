import React from 'react';
import ChatbotDemo from '../components/ChatbotDemo';

// Não há mais necessidade de importar ou renderizar o Footer aqui

const DemoBotPage: React.FC = () => {
  return (
    // O container agora apenas centraliza o conteúdo dentro do espaço
    // que o MainLayout já forneceu.
    <div className="flex justify-center items-center h-full px-4">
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