import React from 'react';

// 1. RENOMEADO: A interface de props agora corresponde ao nome do componente.
interface NossaSolucaoProps {
  icon: string;
  title: string;
  description: string;
  iconBgClass: string;
}

// 2. NOME ATUALIZADO: O nome do componente está correto.
const NossaSolucao: React.FC<NossaSolucaoProps> = ({ icon, title, description, iconBgClass }) => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center gap-4 mb-5">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${iconBgClass}`}>
          <img src={icon} alt={title} className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
      </div>
      <p className="text-gray-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

// 3. EXPORT CORRIGIDO: Agora exporta o componente correto.
export default NossaSolucao;
