const Usuario = require("../models/Usuario");// asegúrate de que el archivo/modelo exista
const Pedido = require("../models/pedido.model"); // este modelo también debe existir
const path = require("path");

// Crear usuario
exports.crearUsuario = async (req, res) => {
  try {
    const { fullname, email, phone, addressLine1, addressLine2, username, password, country, purpose } = req.body;

    // si viene archivo
    const filePath = req.file ? req.file.filename : null;

    const nuevoUsuario = new Usuario({
      fullname,
      email,
      phone,
      addressLine1,
      addressLine2,
      username,
      password,
      country,
      purpose,
      filePath
    });

    await nuevoUsuario.save();

   return res.status(201).json({ok: true, message: "Usuario registrado correctamente", usuario: nuevoUsuario });
  } catch (error) {
    console.error("❌ Error en crearUsuario:", error.message);
   return res.status(500).json({ok: false, error: error.message });
  }
};



// ---------------------
// Autenticar usuario y crear pedido
// ---------------------
exports.autenticarYComprar = async (req, res) => {
  const { username, password, nombreProducto, precio } = req.body;

  try {
    const usuario = await Usuario.findOne({ username, password });

    if (!usuario) {
      return res.status(401).json({ mensaje: "Usuario y/o contraseña incorrectos." });
    }

    // Si el usuario existe, crear el pedido
    const nuevoPedido = new Pedido({
      id_usuario: usuario._id,
      nombreProducto,
      precio
    });

    await nuevoPedido.save();

    return res.status(200).json({
      mensaje: `Felicidades ${usuario.fullname}, la compra de su ${nombreProducto} por un valor de $${precio} fue exitosa. 
      Por favor, esté pendiente, en los próximos 3 días estará recibiendo el pedido. Muchas gracias.`,
      pedido: nuevoPedido,
      usuario: { fullname: usuario.fullname }
    });

  } catch (error) {
    console.error("❌ Error en autenticarYComprar:", error.message);
    return res.status(500).json({ mensaje: "Error del servidor." });
  }
};

//Implementa la lógica para buscar al usuario, generar una nueva contraseña y actualizar el documento.
exports.olvideContrasena = async (req, res) => {
    const { email } = req.body;

    try {
        // 1. Buscar el usuario por correo electrónico
        const usuario = await Usuario.findOne({ email });

        // Si el usuario no existe, devuelve un error
        if (!usuario) {
            return res.status(404).json({ mensaje: 'Correo no encontrado. Por favor, regístrate.' });
        }

        // 2. Generar una nueva contraseña numérica de 5 dígitos
        const nuevaContrasena = Math.floor(10000 + Math.random() * 90000).toString();

        // 3. Actualizar la contraseña del usuario en la base de datos
        usuario.password = nuevaContrasena;
        await usuario.save();

        // 4. Enviar una respuesta de éxito al frontend
        // Nota: En un proyecto real, se enviaría la contraseña por correo electrónico, no en la respuesta.
        // res.status(200).json({ mensaje: `Se envió una nueva contraseña (${nuevaContrasena}) a tu correo electrónico.` });
        res.status(200).json({ mensaje: `Tu nueva contraseña (${nuevaContrasena}) .` });

    } catch (error) {
        res.status(500).json({ mensaje: 'Ocurrió un error en el servidor.', error: error.message });
    }
};
