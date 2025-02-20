import React, { useState } from 'react';
import './Realisations.css';
import { dataRealisation } from './dataRealisation';

const Realisations = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <section className="realisations">
      <h1>Mes Réalisations</h1>
      <div className="filters">
        {['all', 'html', 'js', 'seo', 'react', 'backend'].map((category) => (
          <button
            key={category}
            className={activeCategory === category ? 'active' : ''}
            onClick={() => setActiveCategory(category)}
          >
            {category.toUpperCase()}
          </button>
        ))}
      </div>
      <div className="rea-grid">
        {dataRealisation
          .filter(
            (rea) =>
              activeCategory === 'all' || rea.category === activeCategory,
          )
          .map((rea) => (
            <a
              key={rea.id}
              href={rea.link}
              target="_blank"
              rel="noopener noreferrer"
              className="rea-card"
            >
              <img src={rea.image} alt={rea.title} />
              <div className="details">
                <h3>{rea.title}</h3>
                <p>{rea.description}</p>
              </div>
            </a>
          ))}
      </div>
    </section>
  );
};

export default Realisations;
