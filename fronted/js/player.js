// frontend/js/player.js

let currentSongIndex = 0;
let songs = [];
let audio = new Audio();
let isPlaying = false;

// Elementos del DOM
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const volumeSlider = document.getElementById('volume');
const songTitle = document.getElementById('song-title');
const songArtist = document.getElementById('song-artist');

// ===============================
// Cargar canciones desde main.js
// ===============================
function loadSongs(songList) {
  songs = songList;
  if (songs.length > 0) {
    setSong(0);
  }
}

// ===============================
// Setear canción actual
// ===============================
function setSong(index) {
  if (index < 0) index = songs.length - 1;
  if (index >= songs.length) index = 0;

  currentSongIndex = index;
  audio.src = songs[currentSongIndex].url;
  songTitle.textContent = songs[currentSongIndex].title;
  songArtist.textContent = songs[currentSongIndex].artist;
  if (isPlaying) audio.play();
}

// ===============================
// Play / Pause
// ===============================
function togglePlay() {
  if (!isPlaying) {
    audio.play();
    isPlaying = true;
    playBtn.textContent = '⏸️';
  } else {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = '▶️';
  }
}

// ===============================
// Siguiente canción
// ===============================
function nextSong() {
  setSong(currentSongIndex + 1);
  if (!isPlaying) togglePlay();
}

// ===============================
// Canción anterior
// ===============================
function prevSong() {
  setSong(currentSongIndex - 1);
  if (!isPlaying) togglePlay();
}

// ===============================
// Control de volumen
// ===============================
function setVolume(value) {
  audio.volume = value;
}

// ===============================
// Eventos de botones
// ===============================
playBtn.addEventListener('click', togglePlay);
nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);
volumeSlider.addEventListener('input', (e) => setVolume(e.target.value));

// ===============================
// Exportar función para main.js
// ===============================
export { loadSongs };
