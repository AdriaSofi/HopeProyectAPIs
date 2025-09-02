const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// "Base de datos" temporal
let usuarios = [];

// Endpoint de registro
app.post("/api/register", async (req, res) => {
    const { nombre, apellidos, usuario, email, password, biografia, pais, fechaNacimiento } = req.body;

    const existe = usuarios.find(u => u.email === email || u.usuario === usuario);
    if (existe) return res.status(400).json({ error: "El usuario ya existe" });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const nuevoUsuario = {
        id: usuarios.length + 1,
        nombre,
        apellidos,
        usuario,
        email,
        password: passwordHash,
        biografia,
        pais,
        fechaNacimiento
    };

    usuarios.push(nuevoUsuario);

    res.status(201).json({ mensaje: "Usuario registrado con éxito", usuario: nuevoUsuario });
});

// Endpoint de login
app.post("/api/login", async (req, res) => {
    const { emailOrUser, password } = req.body;

    const usuario = usuarios.find(u => u.email === emailOrUser || u.usuario === emailOrUser);
    if (!usuario) return res.status(400).json({ error: "Usuario no encontrado" });

    const passwordValida = await bcrypt.compare(password, usuario.password);
    if (!passwordValida) return res.status(400).json({ error: "Contraseña incorrecta" });

    const token = jwt.sign({ id: usuario.id, email: usuario.email }, "secreto", { expiresIn: "1h" });

    res.json({ mensaje: "Inicio de sesión exitoso", token });
});

// Nueva ruta para obtener perfil
app.get("/api/perfil/:usuario", (req, res) => {
    const { usuario } = req.params;
    const user = usuarios.find(u => u.usuario === usuario || u.email === usuario);

    if (!user) {
        return res.status(404).json({ error: "Usuario no encontrado" });
    }
    
    res.json({
        usuario: user.usuario,
        email: user.email,
        nombre: user.nombre || "",
        apellidos: user.apellidos || "",
        biografia: user.bio || "",
        pais: user.pais || "",
        fechaNacimiento: user.fechaNacimiento || ""
    });
});


// Arrancar servidor
app.listen(3000, () => console.log("Servidor en http://localhost:3000"));
