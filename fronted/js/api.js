// frontend/js/api.js

const API = axios.create({ baseURL: 'http://localhost:5000/api' });


// ===============================
// Obtener todas las canciones
// ===============================
async function getSongs() {
  try {
    const res = await fetch(`${API_BASE}/songs`);
    if (!res.ok) throw new Error('Error al obtener canciones');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error(err);
    return [];
  }
}

// ===============================
// Obtener canciones top hits
// ===============================
async function getTopHits() {
  try {
    const res = await fetch(`${API_BASE}/songs/top`);
    if (!res.ok) throw new Error('Error al obtener top hits');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error(err);
    return [];
  }
}

// ===============================
// Obtener recomendaciones para el usuario
// ===============================
async function getRecommendations(userId) {
  try {
    const res = await fetch(`${API_BASE}/users/${userId}/recommendations`);
    if (!res.ok) throw new Error('Error al obtener recomendaciones');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error(err);
    return [];
  }
}

// ===============================
// Exportar funciones
// ===============================
export { getSongs, getTopHits, getRecommendations };

export const songsDB = [
  {
    id: 1,
    title: "ORULA",
    artist: "Victor Mendivil",
    cover: "images/ORULA.jpg",
    audio: "audio/ORULA.mp3"
  },
  {
    id: 2,
    title: "PLAK",
    artist: "Victor Mendivil",
    cover: "images/PLAK.jpg",
    audio: "audio/PLAK.mp3"
  },
];

