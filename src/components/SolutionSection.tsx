import React from 'react';
import ChatDemo from "../components/ChatbotDemo";
import checkIcon from '../assets/check-circle.png';
import Button from '../components/Button'; // 1. BOTÃO IMPORTADO

const SolutionSection = () => {
  const benefits = [
    "Instruções passo a passo para acessar a plataforma.",
    "Lembretes automáticos antes da consulta.",
    "Solução de problemas técnicos comuns.",
    "Opção de contato com suporte humano quando necessário.",
  ];

  return (
    <section className="py-20 px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Nossa Solução</h2>
      </div>

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-8 lg:p-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Coluna Esquerda */}
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Chatbot Assistente para Teleconsultas
          </h3>
          <p className="text-gray-700 mb-6">
            Desenvolvemos um chatbot inteligente que guia os pacientes do HC através do processo de acesso às teleconsultas, oferecendo:
          </p>
          <ul className="space-y-3">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-start">
                <img src={checkIcon} alt="Check" className="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-700">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Coluna Direita */}
        <div>
          <h3 className="text-xl font-semibold text-center text-gray-800 mb-2">
            Demonstração do Chatbot
          </h3>
          <p className="text-gray-600 text-center text-sm mb-4">
            Experimente como nosso chatbot ajuda os pacientes.
          </p>
          <ChatDemo />
        </div>
      </div>
      
      {/* ATUALIZADO: Cenário 2 - Leva para a rota /demobot */}
      <div className="text-center mt-12">
        <Button to="/demobot" variant="primary">
          Veja nosso Bot
        </Button>
      </div>
    </section>
  );
};

export default SolutionSection;
