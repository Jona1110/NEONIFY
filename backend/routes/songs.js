// backend/routes/songs.js

const express = require('express');
const Song = require('../models/song');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// ===============================
// Obtener todas las canciones
// ===============================
router.get('/', async (req, res) => {
  try {
    const songs = await Song.find();
    res.json(songs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al obtener canciones' });
  }
});

// ===============================
// Obtener canción por ID
// ===============================
router.get('/:id', async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) return res.status(404).json({ message: 'Canción no encontrada' });
    res.json(song);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al obtener la canción' });
  }
});

// ===============================
// Agregar nueva canción (protegido)
// ===============================
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, artist, url, cover, duration, genre } = req.body;
    const song = new Song({ title, artist, url, cover, duration, genre });
    await song.save();
    res.status(201).json({ message: 'Canción agregada', song });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al agregar canción' });
  }
});

module.exports = router;
