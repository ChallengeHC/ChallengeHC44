import React from 'react';


import Hero from '../components/Hero';
import SolutionSection from '../components/SolutionSection';
import ProblemSection from '../components/ProblemSection'; 


const HomePage = () => {
  return (
    <>
      <Hero />
      <ProblemSection />
      <SolutionSection />
    </>
  );
};

export default HomePage;