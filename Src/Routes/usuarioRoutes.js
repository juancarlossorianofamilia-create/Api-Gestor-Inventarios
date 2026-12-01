const express = require('express');
const router = express.Router();
const usuarioControllers = require('../Controllers/usuarioControllers');

// Definir las rutas para los usuarios y asociarlas con las funciones del controlador
router.get('/', usuarioControllers.getTodosUsuarios); 
router.get('/:Id', usuarioControllers.usuariosPorId); 
router.post('/', usuarioControllers.crearUsuario); 
router.put('/:Id', usuarioControllers.actualializarUsuario); 
router.delete('/:Id', usuarioControllers.eliminarUsuario); 


module.exports = router; // Exportar el enrutador para su uso en la aplicación principal
