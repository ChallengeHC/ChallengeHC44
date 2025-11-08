import React from 'react';
import IntegrantesCard from '../components/IntegrantesCard';

const teamMembers = [
  {
    photoUrl: "/src/assets/foto-kaique.png",
    name: "Kaique Mascarenhas",
    rm: "RM 565802",
    role: "Desenvolvedor Backend (1TDSPK)",
    description: "Aluno em formação, responsável pela documentação, banco de dados e criação em Java.",
    linkedinUrl: "https://www.linkedin.com/in/kaique-mascarenhas-70378632a/",
    githubUrl: "https://github.com/ixiagora",
    email: "kaiquemascarenhasdossantos@gmail.com",
  },
  {
    photoUrl: "/src/assets/foto-riquelme.png",
    name: "Riquelme Nascimento",
    rm: "RM 565468",
    role: "Desenvolvedor Front-end (1TDSPK)",
    description: "Estudante em formação, liderando a criação do chatbot e gerenciamento de banco de dados.",
    linkedinUrl: "https://www.linkedin.com/in/riquelme-nascimento-958a7819b/",
    githubUrl: "https://github.com/riquelmee06",
    email: "riquelmenacimento40@gmail.com",
  },
  {
    photoUrl: "/src/assets/foto-felipe.png",
    name: "Felipe Augusto",
    rm: "RM 563982",
    role: "Desenvolvedor Backend (1TDSPK)",
    description: "Aluno em processo de formação, desenvolvendo Python e a criação do chatbot.",
    linkedinUrl: "https://www.linkedin.com/in/felipe-augusto-5a24b7293/",
    githubUrl: "https://github.com/FeliipeAugusto",
    email: "felipeaugustol.contato@gmail.com",
  },
];

const IntegrantesPage: React.FC = () => {
  return (
    <div className="pt-12 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        <header className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3 tracking-tight">Nossa Equipe</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Conheça os desenvolvedores por trás da solução de chatbot para o HC.
          </p>
        </header>
        
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mb-20">
          {teamMembers.map((member) => (
            <IntegrantesCard
              key={member.rm}
              photoUrl={member.photoUrl}
              name={member.name}
              rm={member.rm}
              role={member.role}
              description={member.description}
              linkedinUrl={member.linkedinUrl}
              githubUrl={member.githubUrl}
              email={member.email}
            />
          ))}
        </section>

        <section className="bg-white p-8 sm:p-10 rounded-xl shadow-lg border border-gray-100">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b-2 border-hc-blue pb-4">Nossa Missão</h2>
          
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="mb-4">
              Estamos engajados em aplicar nossos conhecimentos como estudantes para contribuir com melhorias no acesso à saúde por meio da tecnologia. Nosso projeto está sendo desenvolvido especialmente para o HC, com o objetivo de criar soluções que unam funcionalidade e empatia. Mesmo em fase de aprendizado, unimos esforços em áreas como desenvolvimento de software, experiência do usuário (UX) e conhecimento sobre os desafios de ambientes hospitalares. Com isso, buscamos esta ferramenta que realmente faça a diferença na rotina de pacientes e profissionais da saúde.
            </p>
            <p>
              Acreditamos que a tecnologia precisa ser clara, acessível e centrada nas pessoas — principalmente quando se trata de cuidados com a saúde. Por isso, estamos desenvolvendo um chatbot voltado para reduzir as faltas em consultas digitais, auxiliando os pacientes com lembretes e orientações claras. Nosso foco é oferecer um meio simples e eficiente para que mais pessoas consigam comparecer aos atendimentos virtuais no momento certo, superando barreiras como esquecimento, desinformação ou dificuldades técnicas.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
};

export default IntegrantesPage;