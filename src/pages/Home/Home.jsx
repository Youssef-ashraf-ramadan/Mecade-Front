import React from 'react';
import HeroSection from '../../components/Hero/HeroSection';
import GameStore from '../../components/GameStore/GameStore';
import Offers from '../../components/Offers/offers';

const Home = () => {
  return (
    <>
      <HeroSection />
      <GameStore />
      <Offers />
    </>
  );
};

export default Home;
