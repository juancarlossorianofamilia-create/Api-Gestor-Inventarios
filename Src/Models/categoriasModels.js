const {pool} = require('../Config/bdInventario'); 

// Función para obtener todas las categorías desde la base de datos
const getTodasCategorias = async () => {
    const [categorias] = await pool.query('SELECT * FROM categorias'); // Ejecutar la consulta para obtener todas las categorías
    return categorias; // Devolver las categorías obtenidas
}

// Función para obtener una categoría por su ID desde la base de datos
const getCategoriasPorId = async (Id) => {
    const [categoria] = await pool.query('SELECT * FROM categorias WHERE Id = ?', [Id]); // Ejecutar la consulta para obtener la categoría por su ID
    return categoria[0]; // Devolver la categoría obtenida (el primer elemento del array)
}

// Función para crear una nueva categoría en la base de datos
const crearCategorias = async (categoriasDatos) => {
    const { Nombre } = categoriasDatos; // Desestructurar el nombre de la categoría desde los datos proporcionados
    const [result] = await pool.query('INSERT INTO categorias (Nombre) VALUES (?)', [Nombre]);
    return result.insertId; // Devolver el ID de la categoría creada
}

// Función para actualizar una categoría existente en la base de datos
const actualizarCategorias = async (Id, categoriasDatos) => {
    const { Nombre } = categoriasDatos; // Desestructurar el nombre de la categoría desde los datos proporcionados
    const [result] = await pool.query('UPDATE categorias SET Nombre = ? WHERE Id = ?', [Nombre, Id]); // Ejecutar la consulta para actualizar la categoría
    return result.affectedRows; // Devolver el número de filas afectadas por la actualización
}

// Función para eliminar una categoría de la base de datos
const eliminarCategorias = async (Id) => {
    const [result] = await pool.query('DELETE FROM categorias WHERE Id = ?', [Id]); // Ejecutar la consulta para eliminar la categoría por su ID
    return result.affectedRows; // Devolver el número de filas afectadas por la eliminación
}

module.exports = {
    getTodasCategorias,
    getCategoriasPorId,
    crearCategorias,
    actualizarCategorias,
    eliminarCategorias
}; // Exportar las funciones del modelo para su uso en los controladores    