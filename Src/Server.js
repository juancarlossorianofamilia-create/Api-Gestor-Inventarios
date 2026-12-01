const express = require('express'); // Importar el módulo Express para crear la aplicación web
require('dotenv').config(); // Cargar variables de entorno desde el archivo .env
//const {pool, getConnection} = require('./Config/bdInventario');
const provedorRoutes = require('./Routes/provedorRoutes'); // Importar las rutas de proveedores
const categoriasRoutes = require('./Routes/categoriasRoutes');
const usuarioRoutes = require('./Routes/usuarioRoutes');


const App = require('express')(); // Crear una instancia de la aplicación Express
App.use(express.json()); // Middleware para parsear el cuerpo de las solicitudes como JSON

App.use('/provedores', provedorRoutes); // Usar las rutas de proveedores en la aplicación
App.use('/categorias', categoriasRoutes); // Usar las rutas de categorias en la aplicación
App.use('/usuarios', usuarioRoutes); // Usar las rutas de categorias en la aplicación


App.listen(3000, () => {
    console.log('Servidor escuchando en http://localhost:3000');
});