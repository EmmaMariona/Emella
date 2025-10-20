const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();

// ==================== NODemailer ====================
const transporter = nodemailer.createTransport({
    service: 'Gmail', // Cambiar a 'Outlook' si usas Outlook
    auth: {
        user: 'sistemas202504@gmail.com', // Tu correo Gmail
        pass: 'hapx fawq mlzl jtqk',       // Clave de aplicación
    },
});

transporter.verify((error, success) => {
    if (error) console.error('Error al conectar con el correo:', error);
    else console.log('Conexión exitosa con el servicio de correo.');
});

// ==================== MIDDLEWARE ====================
app.use(express.json());
app.use(cors());

// ==================== CONEXIÓN A MYSQL ====================
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'NuevaContraseña', // root sin contraseña
    database: 'tienda_maquillaje'
});

db.connect(err => {
    if (err) {
        console.error('Error al conectar a la base de datos:', err);
        return;
    }
    console.log('Conexión exitosa a la base de datos.');
});

// ==================== RUTAS ====================

// Registro de usuario
app.post('/register', async (req, res) => {
    const { nombre, apellido, email, password } = req.body;
    if (!nombre || !apellido || !email || !password) return res.status(400).json({ message: 'Todos los campos son requeridos.' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const query = 'INSERT INTO usuarios (nombre, apellido, email, password) VALUES (?, ?, ?, ?)';
    db.query(query, [nombre, apellido, email, hashedPassword], (err, result) => {
        if (err) return res.status(500).json({ message: 'Error al registrar el usuario.', error: err });
        res.status(201).json({ message: 'Usuario registrado con éxito.' });
    });
});

// Login
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email y contraseña son requeridos.' });

    const query = 'SELECT * FROM usuarios WHERE email = ?';
    db.query(query, [email], async (err, results) => {
        if (err || results.length === 0) return res.status(400).json({ message: 'Email o contraseña incorrectos.' });

        const user = results[0];
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) return res.status(400).json({ message: 'Email o contraseña incorrectos.' });

        const token = jwt.sign({ id: user.id, nombre: user.nombre, email: user.email }, 'tu_secreto', { expiresIn: '1h' });
        res.json({ message: 'Inicio de sesión exitoso.', token });
    });
});

// Registrar una compra y enviar correo
app.post('/compras', (req, res) => {
    const { usuario_id, productos, total } = req.body;
    if (!usuario_id || !Array.isArray(productos) || productos.length === 0 || !total) return res.status(400).json({ message: 'Faltan campos requeridos.' });

    const query = 'INSERT INTO compras (usuario_id, productos, total, fecha) VALUES (?, ?, ?, NOW())';
    db.query(query, [usuario_id, JSON.stringify(productos), total], (err, result) => {
        if (err) return res.status(500).json({ message: 'Error al registrar la compra.', error: err });

        const userQuery = 'SELECT email FROM usuarios WHERE id = ?';
        db.query(userQuery, [usuario_id], (err, userResult) => {
            if (err || userResult.length === 0) return res.status(500).json({ message: 'Error al obtener el correo del usuario.', error: err });

            const userEmail = userResult[0].email;

            // Crear tabla HTML con productos
            let productDetails = `
                <table border="1" cellpadding="5" cellspacing="0" style="border-collapse: collapse; width: 100%; text-align: left;">
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Descripción</th>
                            <th>Precio (LPS)</th>
                            <th>Cantidad</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            productos.forEach(product => {
                productDetails += `
                    <tr>
                        <td>${product.nombre}</td>
                        <td>${product.descripcion}</td>
                        <td>${product.precio}</td>
                        <td>${product.cantidad}</td>
                    </tr>
                `;
            });
            productDetails += `</tbody></table>`;

            const mailOptions = {
                from: 'sistemas202504@gmail.com', // Debe ser el mismo que auth.user
                to: userEmail,
                subject: 'Confirmación de Compra - VansueGlam Makeup',
                html: `<h1>¡Gracias por tu compra!</h1>
                       <p><strong>Total:</strong> LPS ${total}</p>
                       <p><strong>Detalles de los productos:</strong></p>
                       ${productDetails}`,
            };

            transporter.sendMail(mailOptions, (err, info) => {
                if (err) {
                    console.error('Error al enviar el correo:', err);
                    return res.status(500).json({ message: 'Compra registrada, pero ocurrió un error al enviar el correo.' });
                }
                console.log('Correo enviado:', info.response);
                res.status(201).json({ message: 'Compra registrada y correo enviado con éxito.' });
            });
        });
    });
});

// ==================== INICIAR SERVIDOR ====================
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Servidor en funcionamiento en el puerto ${port}`));
