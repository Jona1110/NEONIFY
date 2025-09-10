// backend/routes/users.js

const express = require('express');
const User = require('../models/user');
const Playlist = require('../models/playlist');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// ===============================
// Obtener perfil del usuario logueado
// ===============================
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password').populate('playlists');
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al obtener perfil' });
  }
});

// ===============================
// Actualizar perfil del usuario
// ===============================
router.put('/me', authMiddleware, async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

    if (name) user.name = name;
    if (email) user.email = email;

    await user.save();
    res.json({ message: 'Perfil actualizado', user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al actualizar perfil' });
  }
});

// ===============================
// Obtener playlists de un usuario
// ===============================
router.get('/:id/playlists', async (req, res) => {
  try {
    const playlists = await Playlist.find({ owner: req.params.id }).populate('songs');
    res.json(playlists);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error al obtener playlists del usuario' });
  }
});

module.exports = router;
