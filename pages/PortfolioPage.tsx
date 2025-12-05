import React from 'react';
import PageHeader from '../components/PageHeader';
import Portfolio from '../components/Portfolio';

const PortfolioPage: React.FC = () => {
  return (
    <>
      <PageHeader 
        title="Our Portfolio" 
        subtitle="Explore our latest work across different industries." 
      />
      <Portfolio />
    </>
  );
};

export default PortfolioPage;