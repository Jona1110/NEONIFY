// backend/middleware/auth.js

const jwt = require('jsonwebtoken');
require('dotenv').config();

function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ message: 'No token proporcionado' });

  const token = authHeader.split(' ')[1]; // Bearer <token>
  if (!token) return res.status(401).json({ message: 'Token inválido' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Guardamos la info del usuario en req.user
    next();
  } catch (err) {
    console.error(err);
    res.status(403).json({ message: 'Token no válido o expirado' });
  }
}

module.exports = authMiddleware;
