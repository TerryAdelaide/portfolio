import React from 'react';
import Presentation from '../presentation/Presentation';
import Realisations from '../realisations/Realisations';

const Home = () => {
  return (
    <main>
      <div id="presentation-projet">
        <Presentation />
      </div>
      <div id="realisations-projet">
        <Realisations />
      </div>
    </main>
  );
};

export default Home;
