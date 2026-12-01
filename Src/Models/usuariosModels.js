const {pool} = require('../Config/bdInventario');

// Función para obtener todos los usuarios
const getTodosUsuarios = async () => {
    const [usuarios] = await pool.query('SELECT * FROM usuarios')
    return usuarios;
}

// Función para obtener todos los usuarios por Id
const getUsuarioPorId = async (Id) => {
    const [usuarios] = await pool.query('SELECT * FROM usuarios WHERE Id = ?', [Id]);
    return usuarios[0];
}

// Función para crear usuario
const crearUsuarios = async (datosUsuarios) => {
    const {Nombre, Email, Password, Rol} = datosUsuarios;
    const [resultado] = await pool.query('INSERT INTO usuarios (Nombre, Email, Password, Rol) VALUES (?, ?, ?, ?)', [Nombre, Email, Password, Rol]);
    return resultado.insertId; // Retornar el ID del nuevo proveedor creado
}


// Función para actualizar un usuario
const actualizarUsuario = async (Id, datosUsuarios) => {
    const {Nombre, Email, Password, Rol} = datosUsuarios;
    const [usuarios] = await pool.query('UPDATE usuarios SET Nombre = ?, Email = ?, Password = ?, Rol = ? WHERE Id = ?', [Nombre, Email, Password, Rol,  Id])
    return usuarios.affectedRows;
}

// Función para actualizar eliminar usuario
const eliminarUsuario = async (Id) => {
    const [usuario] = await pool.query('DELETE FROM usuarios WHERE Id = ?', [Id])
    return usuario.affectedRows;
}

module.exports = {
    getTodosUsuarios,
    getUsuarioPorId,
    crearUsuarios,
    actualizarUsuario,
    eliminarUsuario
}