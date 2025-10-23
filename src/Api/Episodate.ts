const API_BASE_URL = 'https://www.episodate.com/api';

export const getMostPopularShows = async (page: number = 1) => {
  const response = await fetch(`${API_BASE_URL}/most-popular?page=${page}`);
  if (!response.ok) throw new Error("Error al cargar los shows más populares");
  return response.json();
};

export const searchShows = async (query: string) => {
  const response = await fetch(`${API_BASE_URL}/search?q=${query}`);
  if (!response.ok) throw new Error("Error al buscar shows");
  return response.json();
};

export const getShowDetails = async (id: string) => {
  const response = await fetch(`${API_BASE_URL}/show-details?q=${id}`);
  if (!response.ok) throw new Error("Error al cargar los detalles del show");
  return response.json();
};

export const getTopRatedShows = async (page: number = 1) => {
  const data = await getMostPopularShows(page);
  const shows = data.tv_shows || [];
  
  shows.sort((a: any, b: any) => b.rating - a.rating);
  return { ...data, tv_shows: shows };
};


export const getPopularShowsByCountry = async (country: string, page: number = 1) => {
  const data = await getMostPopularShows(page);
  const shows = (data.tv_shows || []).filter((s: any) => s.country === country);
  return { ...data, tv_shows: shows, pages: 1 }; 
};
export const getRankingShows = async (page: number = 1) => {
  try {
    const response = await fetch(`https://www.episodate.com/api/most-popular?page=${page}`);
    if (!response.ok) throw new Error("Error al obtener ranking");

    const data = await response.json();
    const shuffled = data.tv_shows.sort(() => Math.random() - 0.5);

    return { ...data, tv_shows: shuffled };
  } catch (error) {
    console.error(error);
    return { tv_shows: [], pages: 1 };
  }
};


export const getRecommendedShows = async (page: number = 1) => {
  try {
    const response = await fetch(`https://www.episodate.com/api/most-popular?page=${page}`);
    if (!response.ok) throw new Error("Error al obtener recomendados");

    const data = await response.json();
    const recommended = data.tv_shows.slice(0, 10);

    return { ...data, tv_shows: recommended };
  } catch (error) {
    console.error(error);
    return { tv_shows: [], pages: 1 };
  }
};