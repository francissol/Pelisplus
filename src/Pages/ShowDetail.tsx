import React, { useEffect, useState } from "react";
import { getShowDetails } from "../Api/Episodate"; 

interface ShowDetail {
  description?: string | null;
  image_path?: string | null;
  name: string;
  rating?: string | number | null;
  genres?: string[] | null;
  start_date?: string | null;
  status?: string | null;
  country?: string | null;
  episodes?: {
    air_date: string;
    season: number;
    episode: number;
    name: string;
  }[] | null;
}

interface ShowDetailProps {
  showId: number;
  onBack: () => void;
}

const ShowDetail: React.FC<ShowDetailProps> = ({ showId, onBack }) => {
  const [details, setDetails] = useState<ShowDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDetails = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await getShowDetails(String(showId)); 
        setDetails(response.tvShow);
      } catch (err) {
        console.error(err);
        setError("Lo sentimos, no pudimos cargar los detalles de este show.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchDetails();
  }, [showId]);

  if (isLoading) {
    return <div className="detail-loading">Cargando detalles...</div>;
  }

  if (error || !details) {
    return (
      <div className="show-detail-container">
        <button onClick={onBack} className="back-button">← Volver a la Lista</button>
        <div className="error-message">{error || "No se encontraron detalles."}</div>
      </div>
    );
  }
  
  const description = details.description
    ? details.description.replace(/<[^>]*>?/gm, '')
    : 'Descripción no disponible.';

 return (
  <div className="show-detail-container">
    <button onClick={onBack} className="back-button">← Volver a la Lista</button>

   
    <div
      className="detail-header-section"
      style={{ backgroundImage: `url(${details.image_path})` }}
    >
      <div className="detail-header-overlay">
        <h2 className="show-title">{details.name}</h2>
        <p className="detail-rating">⭐ {details.rating || 'N/A'}</p>
         <p><strong>Géneros:</strong> {details.genres?.join(", ") || 'No especificado'}</p>
            <p><strong>Fecha de Inicio:</strong> {details.start_date || 'N/A'}</p>
            <p><strong>Estado:</strong> {details.status || 'N/A'}</p>
            <p><strong>País:</strong> {details.country || 'N/A'}</p>
             <h3 className="section-title">Acerca de</h3>
      </div>
    </div>

  
    <div className="detail-content">

    
      <div className="detail-main-flex">

  
        <section className="detail-section detail-synopsis">
         
          <div className="detail-meta">
           
          </div>
          <div className="detail-description">
          <h4 className="section-titl2">Acerca de</h4>
            <p>{description}</p>
          </div>
        </section>

       
        <section className="detail-section detail-seasons">
          <h3 className="section-title">Temporadas</h3>
          {details.episodes && details.episodes.length > 0 ? (
            <ul className="season-list">
              {Array.from(
                new Set(details.episodes.map(ep => ep.season))
              ).map(season => (
                <li key={season}>
                  <strong>Temporada {season}</strong> — {details.episodes?.filter(ep => ep.season === season).length} episodios
                </li>
              ))}
            </ul>
          ) : (
            <p>No hay información de temporadas disponible.</p>
          )}
        </section>

      </div> 

    </div>
  </div>
);
}

export default ShowDetail;
