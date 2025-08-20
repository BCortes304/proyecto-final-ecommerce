const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const usuarioRoutes = require("./routes/usuario.routes");
const path = require("path");
const cors = require("cors");

dotenv.config();

const app = express();

// Middleware de CORS: ¡Colócalo aquí, antes de las rutas!
app.use(cors({
    origin: 'http://localhost:4200', // Permite solo peticiones desde tu frontend
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Métodos HTTP permitidos
    allowedHeaders: ['Content-Type', 'Authorization'] // Cabeceras permitidas
}));




// Otros middlewares
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // servir archivos


// rutas
app.use("/api/usuarios", usuarioRoutes);


// conectar Mongo
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB conectado"))
  .catch(err => console.error(err));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));

