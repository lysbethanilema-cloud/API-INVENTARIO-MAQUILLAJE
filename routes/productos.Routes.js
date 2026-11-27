const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload');
const verificarApiKey = require('../middlewares/auth');
const {
    leerProductos,
    buscarProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../services/productosService');
// CONSULTA DE PRODUCTOS
router.get('/', async (req, res) => {
    try {
        const productos = await leerProductos();
        res.json(productos);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Error al consultar productos'
        });
    }
});
// CONSULTA DE PRODUCTOS DE ACUERDO A LA ID
router.put('/:id', verificarApiKey, async (req, res) => {
    try {
        const id = Number(req.params.id);
        const producto = await buscarProducto(id);

        if (!producto) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }

        res.json(producto);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Error al consultar el producto'
        });
    }
});
// REGISTRO DE NUEVOS PRODUCTOS
router.post('/', verificarApiKey, async (req, res) => {
    try {
        const { id, nombre, precio } = req.body;

        // VALIDAR DATOS
        if (!Number.isInteger(id) ||
            typeof nombre !== 'string' ||
            nombre.trim() === '' ||
            typeof precio !== 'number' ||
            !Number.isFinite(precio) ||
            precio < 0) {

            return res.status(400).json({
                error: 'Datos de producto no validos'
            });
        }

        // REGISTRAR EN POSTGRESQL
        const nuevoProducto = await crearProducto(
            id, nombre.trim(), precio
        );

        // NOTIFICACION EN TIEMPO REAL
        const io = req.app.get('io');
        io.emit('productoAgregado', nuevoProducto);

        res.status(201).json(nuevoProducto);

    } catch (error) {
        if (error.code === '23505') {
            return res.status(400).json({
                error: 'El ID ya existe'
            });
        }

        console.error(error);
        res.status(500).json({
            error: 'Error al registrar producto'
        });
    }
});
//ACTUALIZAR PRODUCTOS
router.put('/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { nombre, precio } = req.body;

        // VALIDAR DATOS
        if (!Number.isInteger(id) ||
            typeof nombre !== 'string' ||
            nombre.trim() === '' ||
            typeof precio !== 'number' ||
            !Number.isFinite(precio) ||
            precio < 0) {

            return res.status(400).json({
                error: 'Datos de producto no validos'
            });
        }

        // ACTUALIZAR EN POSTGRESQL
        const producto = await actualizarProducto(
            id, nombre.trim(), precio
        );

        if (!producto) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }

        // NOTIFICACION EN TIEMPO REAL
        const io = req.app.get('io');
        io.emit('productoActualizado', producto);

        res.json(producto);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Error al actualizar producto'
        });
    }
});
//ELIMINAR PRODUCTOS
router.delete('/:id', verificarApiKey, async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({
                error: 'ID no valido'
            });
        }

        const producto = await eliminarProducto(id);

        if (!producto) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }

        // NOTIFICACION EN TIEMPO REAL
        const io = req.app.get('io');
        io.emit('productoEliminado', producto);

        res.json({
            mensaje: 'Producto eliminado correctamente'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Error al eliminar producto'
        });
    }
});
// SUBIDA DE IMAGENES
router.post('/imagen', verificarApiKey, upload.single('imagen'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            error: 'No se ha subido ninguna imagen'
        });
    }

    res.json({
        mensaje: 'Imagen subida correctamente',
        imagen: req.file.filename
    });
});

module.exports = router;

