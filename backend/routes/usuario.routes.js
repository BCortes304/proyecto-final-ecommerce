const express = require("express");
const router = express.Router();
const upload = require("../config/multer");
const usuarioController = require("../controllers/usuario.controller");

// POST -> registrar usuario con archivo
router.post("/registro", upload.single("proof-of-address"), usuarioController.crearUsuario);

// POST -> Autenticar usuario y crear pedido
router.post("/login", usuarioController.autenticarYComprar);

// POST -> Ruta para el restablecimiento de contraseña
router.post("/olvide-contrasena", usuarioController.olvideContrasena);

module.exports = router;
