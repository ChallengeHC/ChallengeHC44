import React from "react";

const ChatbotDemo = () => {
  return (
    <div className="w-full max-w-3xl mx-auto bg-white rounded-2xl shadow-md border border-gray-200 flex flex-col">
      
      <div className="bg-sky-500 text-white px-4 py-3 rounded-t-2xl flex-shrink-0">
        <h2 className="font-bold text-lg">HC TeleConsulta Bot</h2>
        <p className="text-sm">Assistente Virtual</p>
      </div>

      <div className="p-4 space-y-4 max-h-96 overflow-y-auto flex-grow">
        
        {/* ... (toda a conversa fica aqui, sem alterações) ... */}
        <div className="flex justify-start">
          <div className="bg-sky-500 text-white px-4 py-2 rounded-xl max-w-[75%]">
            Olá! Sou o assistente virtual do HC. Estou aqui para ajudar com sua teleconsulta. Como posso te ajudar hoje?
          </div>
        </div>
        
        <div className="flex justify-end">
          <div className="bg-gray-200 text-gray-900 px-4 py-2 rounded-xl max-w-[75%]">
            Como faço para acessar minha consulta online?
          </div>
        </div>
        
        <div className="flex justify-start">
          <div className="bg-sky-500 text-white px-4 py-2 rounded-xl max-w-[75%]">
            Para acessar sua consulta online, você precisa seguir estes passos:
            <br /><br />
            1. Verifique seu e-mail ou SMS onde estiver o link da consulta.
            <br />2. Clique no link 15 minutos antes do horário agendado.
            <br />3. Permita o acesso à câmera e microfone quando solicitado.
            <br />4. Aguarde o médico iniciar a consulta.
          </div>
        </div>

        <div className="flex justify-end">
          <div className="bg-gray-200 text-gray-900 px-4 py-2 rounded-xl max-w-[75%]">
            Não, ainda não recebi nenhum link
          </div>
        </div>

        <div className="flex justify-start">
          <div className="bg-sky-500 text-white px-4 py-2 rounded-xl max-w-[75%]">
            Sem problemas! Vamos verificar isso. Por favor, me informe:
            <br /><br />
            1. Seu nome completo
            <br />
            2. Data da sua consulta agendada
            <br />
            3. Nome do médico (se souber)
            <br /><br />
            Com essas informações, posso ajudar a localizar sua consulta e garantir que você receba o link de acesso.
          </div>
        </div>
      </div>

      {/* A COR DE FUNDO FOI ALTERADA AQUI: de 'bg-white' para 'bg-gray-50' */}
      <div className="border-t p-4 bg-blue-100 rounded-b-2xl flex items-center space-x-2 flex-shrink-0">
        <input
          type="text"
          placeholder="Digite sua mensagem..."
          className="flex-grow w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        <button className="bg-sky-500 text-white p-2 rounded-full hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
      
    </div>
  );
};

export default ChatbotDemo;