const usuariosModels = require('../Models/usuariosModels');

// Funcion para llamar a todos los usuarios
const getTodosUsuarios = async (req, res) => {

    try {
        const usuarios = await usuariosModels.getTodosUsuarios();

        if (!usuarios) {
           return res.status(500).json({Mensaje: 'No hay usuarios registrados en la base de datos'})
        }

        res.status(200).json(usuarios)

    } catch (error) {
        console.error('Error al obtener proveedores:', error);
        res.status(500).json({ error: 'Error al obtener proveedores' }); // Enviar un error si ocurre algún problema

    }
}

// Funcion para buscar usuarion por ID

const usuariosPorId = async (req, res) => {

   const {Id} = req.params;
   
    try {

        const usuarios = await usuariosModels.getUsuarioPorId(Id)

        if (!usuarios) {
            return res.status(500).json({Mensaje: 'El usuario no encontrado'})
        }

        res.status(200).json(usuarios)
        

    } catch (error) {
        console.error('Error en el servidor', error)
        res.status(500).json({Mensaje: 'Error en el servidor'})

    }
}

// Funcion para crear usuarion
const crearUsuario = async (req, res) => {

    const datoUsuario = req.body; // Obtener los datos del proveedor desde el cuerpo de la solicitud
    
        try {
           
            if (!datoUsuario.Nombre || !datoUsuario.Email || !datoUsuario.Password || !datoUsuario.Rol ) {

                return res.status(400).json({Mensaje: "Todos los campos son obligatorios"})
               
                
            } else {
                
                const usuarioId = await usuariosModels.crearUsuarios(datoUsuario); // Llamar a la función del modelo para crear el proveedor
                return res.status(201).json({ Id: usuarioId, ...datoUsuario }); // Enviar la respuesta con el ID del nuevo proveedor creado
            }
            
        } catch (error) {
            console.error('Error al crear el usuario:', error);
            res.status(500).json({ error: 'Error al crear el usuario' }); // Enviar un error si ocurre algún problema
        }
       
}

// Funcion para adtualizar
const actualializarUsuario = async (req, res) => {

    try {
       
        const {Id} = req.params;
        const datosUsuarios = req.body;

        if (!datosUsuarios.Nombre || !datosUsuarios.Email || !datosUsuarios.Password || !datosUsuarios.Rol ) {
           return res.status(400).json({Mensaje: "Los datos son obligatorio"})
        
        } else {

            const usuario = await usuariosModels.actualizarUsuario(Id, datosUsuarios)

            if (usuario > 0) {
                return res.status(200).json({Mensaje: "Usuario Actulizado con exito"})
            } else {
                return res.status(404).json({Mensaje: "Usuario no encontrado por favor validar el ID"})   
            }
            
        }    

    } catch (error) {

        console.error('Error al actualizar:', error);
        res.status(500).json({ Mensaje: 'Error al actualizar' });

    }
}

// Funcion para elimanar

const eliminarUsuario = async (req, res) => {

    try {

        const {Id} = req.params;
        
        if (Id === "") {
            return res.status(400).json({Mensaje: "El campo codigo es obligatorio"})
        } else {

            const eliminarUsuario = await usuariosModels.eliminarUsuario(Id);

            if (eliminarUsuario > 0) {
                return res.status(200).json({Mensaje: 'Usuario borrado con exitos'})  
            } else {
                res.status(400).json({Mensaje: "El usurio que intente borrar no existe"})
            }
 
        }


        

    } catch (error) {

        console.error('Error al eliminar el usuario:', error);
        res.status(500).json({ Mensaje: 'Error al eliminar el usuario' });

    }
}

module.exports = {
    getTodosUsuarios,
    usuariosPorId,
    crearUsuario, 
    actualializarUsuario,
    eliminarUsuario
}