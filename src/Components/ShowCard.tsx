import React from "react";

interface ShowCardProps {
  id: number;
  name: string;
  image: string;
  summary: string;
  onClick: (id: number) => void;
}

const ShowCard: React.FC<ShowCardProps> = ({ id, name, image, summary, onClick }) => {
  

  
  const cleanSummary = summary.replace(/<[^>]*>?/gm, "");
  

  return (
    <div className="show-card" onClick={() => onClick(id)}>
      {/* Imagen principal visible */}
      <img src={image} alt={name} loading="lazy" />

      {/* Tarjeta flotante al hacer hover */}
      <div className="show-hover-details">
        <div className="details-metadata">
          <p>
            <strong>Genres:</strong> Comedy, Drama
          </p>
          <p>
            <strong>Station:</strong> ABC (US)
          </p>
          <p>
            <strong>Status:</strong> Ended
          </p>
        </div>

        <div className="details-actions">
          <button
            className="btn-detail-action"
            onClick={(e) => {
              e.stopPropagation();
              onClick(id);
            }}
          >
            <span className="icon">🔍</span> Show details
          </button>

          <button
            className="btn-favorite-action"
            onClick={(e) => e.stopPropagation()}
          >
            Add to Favorites
          </button>

          <h3 className="card-title">{name}</h3>
          <p className="card-subtitle">ABC</p>
        </div>
      </div>
    </div>
  );
};

export default ShowCard;
