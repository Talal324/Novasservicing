import React from 'react';
import Hero from '../components/Hero';
import TrendingServices from '../components/TrendingServices';
import Portfolio from '../components/Portfolio';
import ProcessSection from '../components/ProcessSection';
import PricingSection from '../components/PricingSection';
import Testimonials from '../components/Testimonials';
import BookMeeting from '../components/BookMeeting';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <TrendingServices />
      <Portfolio />
      <ProcessSection />
      <PricingSection />
      <Testimonials />
      <BookMeeting />
    </>
  );
};

export default Home;