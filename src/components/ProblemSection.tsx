// src/components/ProblemSection.tsx

import React from 'react';
import ProblemCard from './ProblemCard';

// Seus imports de ícones
import iconeX from '../assets/icone-x.png';
import iconeRelogio from '../assets/icone-relogio.png';
import iconePergunta from '../assets/icone-pergunta.png';

// TEXTO DAS DESCRIÇÕES ATUALIZADO AQUI
const problemsData = [
  {
    icon: iconeX,
    title: "Alto Índice de Faltas",
    description: "Muitos pacientes não comparecem às teleconsultas agendadas, desperdiçando recursos valiosos e tempo dos profissionais.",
    iconBgClass: "bg-red-100",
  },
  {
    icon: iconeRelogio,
    title: "Dificuldades Técnicas",
    description: "Pacientes enfrentam problemas para acessar e utilizar as plataformas de teleconsulta, gerando frustração e desistências.",
    iconBgClass: "bg-orange-100",
  },
  {
    icon: iconePergunta,
    title: "Falta de Suporte",
    description: "Ausência de um canal de ajuda imediata para resolver dúvidas sobre o acesso e uso da plataforma de teleconsulta.",
    iconBgClass: "bg-blue-100",
  }
];

const ProblemSection = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-12">
          O Problema
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {problemsData.map((problem) => (
            <ProblemCard 
                  key={problem.title}
                  icon={problem.icon}
                  title={problem.title}
                  description={problem.description}
                  iconBgClass={problem.iconBgClass} iconTextColor={''}            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;