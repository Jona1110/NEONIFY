// backend/routes/playlists.js

const express = require('express');
const Playlist = require('../models/playlist');
const Song = require('../models/song');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// ===============================
// Obtener todas las playlists públicas
// ===============================
router.get('/', async (req, res) => {
  try {
    const playlists = await Playlist.find({ isPublic: true }).populate('songs');
    res.json(playlists);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al obtener playlists' });
  }
});

// ===============================
// Obtener playlist por ID
// ===============================
router.get('/:id', async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id).populate('songs');
    if (!playlist) return res.status(404).json({ message: 'Playlist no encontrada' });
    res.json(playlist);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al obtener playlist' });
  }
});

// ===============================
// Crear nueva playlist
// ===============================
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, description, isPublic } = req.body;
    const playlist = new Playlist({
      name,
      description,
      owner: req.user.id,
      songs: [],
      isPublic: isPublic ?? true
    });
    await playlist.save();
    res.status(201).json({ message: 'Playlist creada', playlist });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al crear playlist' });
  }
});

// ===============================
// Agregar canción a playlist
// ===============================
router.post('/:id/add', authMiddleware, async (req, res) => {
  try {
    const { songId } = req.body;
    const playlist = await Playlist.findById(req.params.id);
    if (!playlist) return res.status(404).json({ message: 'Playlist no encontrada' });

    // Verificar si la canción ya está
    if (playlist.songs.includes(songId)) {
      return res.status(400).json({ message: 'La canción ya está en la playlist' });
    }

    playlist.songs.push(songId);
    await playlist.save();
    res.json({ message: 'Canción agregada', playlist });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al agregar canción a playlist' });
  }
});

// ===============================
// Remover canción de playlist
// ===============================
router.post('/:id/remove', authMiddleware, async (req, res) => {
  try {
    const { songId } = req.body;
    const playlist = await Playlist.findById(req.params.id);
    if (!playlist) return res.status(404).json({ message: 'Playlist no encontrada' });

    playlist.songs = playlist.songs.filter(s => s.toString() !== songId);
    await playlist.save();
    res.json({ message: 'Canción removida', playlist });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al remover canción de playlist' });
  }
});

module.exports = router;
