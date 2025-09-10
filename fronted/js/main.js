// frontend/js/main.js

import { getTopHits, getRecommendations } from './api.js';
import { loadSongs } from './player.js';

// Elementos del DOM
const topHitsContainer = document.getElementById('top-hits');
const recommendationsContainer = document.getElementById('recommendations');

// ===============================
// Renderizar canciones en el DOM
// ===============================
function renderSongs(songs, container) {
  container.innerHTML = '';
  songs.forEach((song, index) => {
    const card = document.createElement('div');
    card.classList.add('song-card');
    card.innerHTML = `
      <img src="${song.cover}" alt="${song.title}">
      <h4>${song.title}</h4>
      <p>${song.artist}</p>
    `;
    card.addEventListener('click', () => {
      loadSongs(songs);
      // Iniciar desde la canción seleccionada
      loadSongs(songs);
      const event = new CustomEvent('playSong', { detail: index });
      window.dispatchEvent(event);
    });
    container.appendChild(card);
  });
}

// ===============================
// Inicializar la página
// ===============================
async function init() {
  try {
    // Top Hits
    const topHits = await getTopHits();
    renderSongs(topHits, topHitsContainer);

    // Recomendaciones (ejemplo: usuarioId = 1)
    const recommendations = await getRecommendations(1);
    renderSongs(recommendations, recommendationsContainer);
  } catch (err) {
    console.error('Error al inicializar la página:', err);
  }
}

// ===============================
// Ejecutar init al cargar la página
// ===============================
document.addEventListener('DOMContentLoaded', init);

// js/main.js o un script dentro de library.html
async function fetchPlaylists() {
  try {
    const response = await API.get('/playlists'); // Endpoint de backend
    const playlists = response.data;

    const container = document.getElementById('playlists-container');
    container.innerHTML = ''; // Limpiar antes de mostrar

const div = document.createElement('div');
div.className = 'playlist-card';
div.innerHTML = `
  <h3>${playlist.name}</h3>
  <p>Canciones: ${playlist.songs.length}</p>
`;

  } catch (error) {
    console.error('Error obteniendo playlists:', error);
  }
}

// Ejecutar al cargar la página
document.addEventListener('DOMContentLoaded', fetchPlaylists);

import { songsDB } from './api.js';
import { loadSongs } from './player.js';

document.addEventListener('DOMContentLoaded', () => {
  const topHitsContainer = document.getElementById('top-hits');
  const recommendationsContainer = document.getElementById('recommendations');

  renderSongs(songsDB, topHitsContainer);
  renderSongs(songsDB, recommendationsContainer);

  // Cargar todas las canciones en el player
  loadSongs(songsDB);
});

