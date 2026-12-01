const categoriasModels = require('../Models/categoriasModels');


// Controlador para obtener todas las categorías
const getTodasCategorias = async (req, res) => {

    try {

        const categorias = await categoriasModels.getTodasCategorias(); // Llamar a la función del modelo para obtener todas las categorías
        res.status(200).json(categorias); // Enviar las categorías obtenidas como respuesta JSON

    } catch (error) {
    
        console.error('Error al obtener las categorías:', error);
        res.status(500).json({ error: 'Error al obtener las categorías' });
    
    } 
}

// Controlador para obtener una categoría por su ID

const getCategoriasPorId = async (req, res) => {

    try {

        const { Id } = req.params; // Obtener el ID de la categoría desde los parámetros de la solicitud
        const categorias = await categoriasModels.getCategoriasPorId(Id);
        res.status(200).json(categorias);

    } catch (error) {

        console.error('Error al obtener la categoría:', error);
        res.status(500).json({ error: 'Error al obtener la categoría' });

    } 
}

// Controlador para crear una nueva categoría
const crearCategorias = async (req, res) => {

    try {

        const categoriasDatos = req.body; // Obtener los datos de la categoría desde el cuerpo de la solicitud
        const nuevoId = await categoriasModels.crearCategorias(categoriasDatos);
        res.status(201).json({ id: nuevoId, message: 'Categoría creada exitosamente' });

    } catch (error) {

        console.error('Error al crear la categoría:', error);
        res.status(500).json({ error: 'Error al crear la categoría' });
    
    } 
}

// Controlador para actualizar una categoría existente
const actualizarCategorias = async (req, res) => {

    try {

        const { Id } = req.params; // Obtener el ID de la categoría desde los parámetros de la solicitud
        const categoriasDatos = req.body; // Obtener los datos actualizados de la categoría desde el cuerpo de la solicitud
        await categoriasModels.actualizarCategorias(Id, categoriasDatos);
        res.status(200).json({ message: 'Categoría actualizada exitosamente' });

    } catch (error) {

        console.error('Error al actualizar la categoría:', error);
        res.status(500).json({ error: 'Error al actualizar la categoría' });

    } 
}

// Controlador para eliminar una categoría
const eliminarCategorias = async (req, res) => {

    try {

        const { Id } = req.params; // Obtener el ID de la categoría desde los parámetros de la solicitud
        await categoriasModels.eliminarCategorias(Id);
        res.status(200).json({ message: 'Categoría eliminada exitosamente' });

    } catch (error) {

        console.error('Error al eliminar la categoría:', error);
        res.status(500).json({ error: 'Error al eliminar la categoría' });

    } 
}

module.exports = {
    getTodasCategorias,
    getCategoriasPorId,
    crearCategorias,
    actualizarCategorias,
    eliminarCategorias
}; // Exportar los controladores para su uso en las rutas