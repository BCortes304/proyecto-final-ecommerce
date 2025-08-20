const mongoose = require("mongoose");

const usuarioSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  addressLine1: { type: String, required: true },
  addressLine2: { type: String },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  country: { type: String, required: true },
  purpose: { type: String },
  filePath: { type: String }, // aquí guardaremos el nombre/ruta del PDF o imagen
}, { timestamps: true });

module.exports = mongoose.model("Usuario", usuarioSchema);
