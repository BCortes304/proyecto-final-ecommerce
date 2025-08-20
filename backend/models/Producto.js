// backend/models/Producto.js
const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  descripcion: { type: String },
  precio: { type: Number, required: true },
  imagen: { type: String }, // URL o nombre del archivo
  categoria: { type: String },
  disponible: { type: Boolean, default: true }
});

module.exports = mongoose.model('Producto', productoSchema);
