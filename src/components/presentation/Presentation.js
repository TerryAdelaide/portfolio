import React from 'react';
import { data } from './data';
import './Presentation.css';

const Presentation = () => {
  const imagesToShow = data.slice(0, 4);

  return (
    <div id="presentation">
      <div className="Titre1">
        <h1>Présentation</h1>
      </div>

      <div className="gallery">
        {imagesToShow.map((item) => (
          <div key={item.id} className="card">
            <img
              src={item.cover}
              alt={`Cover of ${item.id}`}
              className="card-img"
            />
          </div>
        ))}
      </div>

      <div className="paragraph1">
        <p>
          Après plusieurs années à exercer différents postes, j'ai décidé de me
          former au métier de développeur fullstack. Je conçois et réalise des
          sites web du cahier des charges à la mise en ligne. J'ambitionne
          d'approfondir ma formation avec Java, PHP et Angular afin de me
          perfectionner avec ces langages. Je vous invite à découvrir les
          projets que j'ai réalisés.
        </p>
      </div>
    </div>
  );
};

export default Presentation;
