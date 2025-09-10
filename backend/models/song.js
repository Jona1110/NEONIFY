// ejemplo song.js
const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  title: String,
  artist: String,
  url: String,
  cover: String,
});

module.exports = mongoose.models.Song || mongoose.model('Song', songSchema);
