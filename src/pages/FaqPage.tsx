import React from 'react';
import { Link } from 'react-router-dom';
import FaqItem from '../components/FaqItem'; 


const faqData = [
  {
    id: 1,
    question: "Como o chatbot ajuda a reduzir faltas nas teleconsultas?",
    answer: "O chatbot atua tirando dúvidas frequentes dos pacientes sobre a consulta, como horário, local, preparação necessária e uso da plataforma. Com essas informações mais acessíveis, o paciente se sente mais seguro e preparado, o que reduz as chances de faltar."
  },
  {
    id: 2,
    question: "O chatbot funciona em qualquer dispositivo?",
    answer: "Sim, o chatbot é compatível com celulares, tablets e computadores. Ele será desenvolvido para atender a todos os pré-requisitos e requisitos de responsividade solicitados pelo HC, garantindo uma experiência fluida e acessível em qualquer tipo de dispositivo."
  },
  {
    id: 3,
    question: "Como o chatbot lida com os pacientes idosos ou com pouca familiaridade tecnológica?",
    answer: "A interface do chatbot é simples, intuitiva e acessível, pensada especialmente para atender usuários de todos os perfis, incluindo idosos e pessoas com pouca familiaridade tecnológica."
  },
  {
    id: 4,
    question: "O chatbot substitui o contato humano no atendimento?",
    answer: "O chatbot complementa o atendimento humano, cuidando das tarefas repetitivas e simples para agilizar o processo. Quando algo precisa de atenção especializada, ele encaminha para um profissional."
  },
  {
    id: 5,
    question: "Como são tratados os dados dos pacientes pelo chatbot?",
    answer: "Todos os dados são protegidos para garantir a segurança e a privacidade dos pacientes. Eles são usados apenas para fins necessários, evitando qualquer tipo de acesso não autorizado."
  }
];


const FaqPage: React.FC = () => {
  return (
    <div className="bg-blue-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        
        <header className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-3">
            Perguntas Frequentes
          </h1>
          <p className="text-lg text-gray-700">
            Respostas para as dúvidas mais comuns sobre nossa solução
          </p>
        </header>

       
        <div className="space-y-4">
          {faqData.map(item => (
            <FaqItem 
              key={item.id}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>

       
        <div className="mt-16 p-8 bg-white rounded-lg shadow-md text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Ainda tem dúvidas?</h2>
          <p className="text-gray-600 mb-6">
            Se não encontrou a resposta que procura, entre em contato conosco. Estamos à disposição para endereçar qualquer dúvida sobre nossa solução.
          </p>
          <Link to="/contato" className="inline-block bg-sky-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-sky-600 transition-colors">
            Entrar em contato
          </Link>
        </div>

      </div>
    </div>
  );
};

export default FaqPage;