const categoriasControllesr = require('../Controllers/categoriasControlles');
const express = require('express'); // Importar el módulo Express para crear las rutas
const router = express.Router(); // Crear un enrutador de Express para definir las rutas

// Definir la ruta para obtener todas las categorías
router.get('/', categoriasControllesr.getTodasCategorias);

// Definir la ruta para obtener una categoría por su ID
router.get('/:Id', categoriasControllesr.getCategoriasPorId);

// Definir la ruta para crear una nueva categoría
router.post('/', categoriasControllesr.crearCategorias);

// Definir la ruta para actualizar una categoría existente
router.put('/:Id', categoriasControllesr.actualizarCategorias);

// Definir la ruta para eliminar una categoría
router.delete('/:Id', categoriasControllesr.eliminarCategorias);

module.exports = router; // Exportar el enrutador para su uso en la aplicación principal
