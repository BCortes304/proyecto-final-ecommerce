// backend/models/Pedido.js
const mongoose = require('mongoose');

const pedidoSchema = new mongoose.Schema({
  id_usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true,
  },
  nombreProducto: {
    type: String,
    required: true,
  },
  precio: {
    type: String, // Usamos String para mantener el formato "$900.000"
    required: true,
  },
  estado: {
    type: String,
    enum: ['pendiente', 'enviado', 'entregado', 'cancelado'],
    default: 'enviado',
  },
  fechaCompra: {
    type: Date,
    default: Date.now,
  },
});


module.exports = mongoose.model('Pedido', pedidoSchema);
