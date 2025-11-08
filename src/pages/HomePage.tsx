// src/pages/HomePage.tsx
import React from 'react';

// Importe os componentes que formam a sua página
import Hero from '../components/Hero';
import SolutionSection from '../components/SolutionSection';
import ProblemSection from '../components/ProblemSection'; // ✅ Mantemos este
// import HowTo from '../components/HowTo'; // ❌ Removemos este

const HomePage = () => {
  return (
    <>
      <Hero />
      <ProblemSection /> {/* Usamos o componente correto aqui */}
      <SolutionSection />
    </>
  );
};

export default HomePage;