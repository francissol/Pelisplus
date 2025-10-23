
import React, { useEffect, useState } from "react";
import { getMostPopularShows, searchShows, getRankingShows, getRecommendedShows } from "../Api/Episodate";
import ShowCard from "../Components/ShowCard";
import Pagination from "../Components/Pagination";

interface Show {
  id: number;
  name: string;
  rating: number;
  image_thumbnail_path: string;
  description?: string;
}

type Category = "popular" | "ranking" | "recomendaciones";

const Home: React.FC<{ onSelectShow: (id: number) => void }> = ({ onSelectShow }) => {
  const [shows, setShows] = useState<Show[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState<Category>("popular");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

 
  const fetchShows = async (
    page: number = 1,
    currentQuery: string = searchQuery,
    currentCategory: Category = category
  ) => {
    setIsLoading(true);
    setError(null);

    try {
      let data: any;

      if (currentQuery) {
        data = await searchShows(currentQuery);
      } else {
        switch (currentCategory) {
          case "popular":
            data = await getMostPopularShows(page);
            break;
          case "ranking":
            data = await getRankingShows(page);
            break;
          case "recomendaciones":
            data = await getRecommendedShows(page);
            break;
          default:
            data = await getMostPopularShows(page);
        }
      }

      const fetchedShows: Show[] = data.tv_shows || [];
      setShows(fetchedShows);
      setTotalPages(currentQuery ? 1 : data.pages || 1);

      if (fetchedShows.length === 0) {
        setError("No se encontraron shows.");
      } else {
        setError(null);
      }
    } catch (err) {
      console.error(err);
      setError("Error al cargar los datos.");
      setShows([]);
      setTotalPages(1);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchShows(currentPage);
  }, [currentPage, category]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // 🔹 Búsqueda
  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
    if (query) await fetchShows(1, query);
    else fetchShows(1, "", category);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch(searchQuery);
  };


  const handleCategoryClick = (selectedCategory: Category) => {
    setCategory(selectedCategory);
    setCurrentPage(1);
    setSearchQuery("");
    fetchShows(1, "", selectedCategory);
  };

  return (
    <div className="App">
   
      <div className="header">
        <h1>PELISPLUS</h1>
        <button onClick={() => handleCategoryClick("popular")}>Mas Populares en Rd</button>
        <button onClick={() => handleCategoryClick("ranking")}>Ranking📈</button>
        <button onClick={() => handleCategoryClick("recomendaciones")}>Recomendaciones</button>

        <div className="search-container">
          <img
            src="https://cdn-icons-png.flaticon.com/512/622/622669.png"
            alt="Buscar"
            className="search-icon"
          />
          <input
            type="text"
            placeholder="Buscar..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>
      </div>

      {/* HERO PRINCIPAL */}
      <div
        className="hero-section"
        style={{
          backgroundImage: `url(${shows[0]?.image_thumbnail_path || 'url_por_defecto.jpg'})`
        }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h2>{shows[0]?.name}</h2>
          <p>Descubre los shows más populares del momento</p>
          <div className="hero-actions">
            <button className="btn-play">▶ Reproducir</button>
            <button className="btn-description">Descripción</button>
          </div>
        </div>
      </div>

      <h2 className="section-title">
        {category === "popular" ? "Shows Populares" :
         category === "ranking" ? "Ranking de Shows" :
         "Recomendaciones"}
      </h2>

      {isLoading && <div className="loading-message">Cargando contenido...</div>}
      {error && <div className="error-message">{error}</div>}

      {!error && (shows.length > 0 || isLoading) && (
        <div className="shows-container">
          {shows.map((show) => (
            <ShowCard
              key={show.id}
              id={show.id}
              name={show.name}
              image={show.image_thumbnail_path}
              summary={show.description || show.name}
              onClick={onSelectShow}
            />
          ))}
        </div>
      )}

      {/* PAGINACIÓN */}
      {totalPages > 1 && !searchQuery && (
        <div className="pagination">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
};

export default Home;
