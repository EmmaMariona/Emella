-- Descargar e Instalar Mysql y Mysql WorkBench
-- Crear la base de datos

/* En el archivo server.js reemplazar el password
Configuración de la conexión a la base de datos
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Shekelo2024', // Reemplaza con tu contraseña
    database: 'tienda_maquillaje'
});*/

CREATE DATABASE IF NOT EXISTS tienda_maquillaje;

-- Usar la base de datos
USE tienda_maquillaje;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    apellido VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- Tabla de compras
CREATE TABLE IF NOT EXISTS compras (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    productos JSON NOT NULL, 
    total DECIMAL(10, 2) NOT NULL,
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);
