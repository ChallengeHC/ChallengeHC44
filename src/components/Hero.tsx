import React from 'react';
import Button from '../components/Button';

export default function Hero() {
  return (
    // Esta seção agora herda a cor de fundo definida no MainLayout (App.tsx),
    // que é onde a cor deve ser definida para toda a aplicação.
    <section className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Card branco, mantendo o contraste com o fundo azul claro (bg-blue-50) global */}
        <div className="bg-white text-gray-800 p-10 md:p-16 rounded-xl shadow-2xl"> 
          
          <h1 className="text-3xl md:text-4xl font-extrabold mb-6">
            Reduzindo Faltas em Teleconsultas
          </h1>

          <p className="text-lg md:text-xl mb-8 leading-relaxed">
            Nossa solução de chatbot ajuda pacientes do HC a não perderem suas consultas virtuais, melhorando o acesso à saúde e otimizando recursos hospitalares.
            </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            
            <Button to="/demobot" variant="primary">
              Ver Demonstração
            </Button>

            <Button to="/contato" variant="outline">
              Entre em Contato
            </Button>
            
          </div>
        </div>
      </div>
    </section>
  );
}
