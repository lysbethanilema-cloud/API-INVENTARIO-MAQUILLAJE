const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload');
const {leerProductos, guardarProductos} = require('../services/productosService');
// CONSULTA DE PRODUCTOS
router.get('/', (req, res) => {res.json(leerProductos());});
// CONSULTA DE PRODUCTOS DE ACUERDO A LA ID
router.get('/:id', (req, res) => {const id = Number(req.params.id); const producto = leerProductos().find(p => p.id === id); if(!producto){return res.status(404).json({error:'Producto no encontrado'});} res.json(producto);});
//REGISTRO DE NUEVOS PRODUCTOS
router.post('/', (req, res) => {
    const { id, nombre, precio } = req.body;
    const productos = leerProductos();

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

    // VERIFICAR SI EL ID YA EXISTE
    if (productos.some(p => p.id === id)) {
        return res.status(400).json({
            error: 'El ID ya existe'
        });
    }

    // CREAR NUEVO PRODUCTO
    const nuevoProducto = {
        id,
        nombre: nombre.trim(),
        precio
    };

    // GUARDAR PRODUCTO
    productos.push(nuevoProducto);
    guardarProductos(productos);

    // NOTIFICACION EN TIEMPO REAL CON SOCKET.IO
    const io = req.app.get('io');
    io.emit('productoAgregado', nuevoProducto);

    // RESPUESTA DEL SERVIDOR
    res.status(201).json(nuevoProducto);
});
//ACTUALIZAR PRODUCTOS 
router.put('/:id', (req, res) => {
    const id = Number(req.params.id);
    const productos = leerProductos();
    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404).json({
            error: 'Producto no encontrado'
        });
    }

    const { nombre, precio } = req.body;

    if (typeof nombre !== 'string' ||
        nombre.trim() === '' ||
        typeof precio !== 'number' ||
        !Number.isFinite(precio) ||
        precio < 0) {
        return res.status(400).json({
            error: 'Datos de producto no validos'
        });
    }

    producto.nombre = nombre.trim();
    producto.precio = precio;

    guardarProductos(productos);

    // NOTIFICACION EN TIEMPO REAL
    const io = req.app.get('io');
    io.emit('productoActualizado', producto);
    console.log('Notificacion PUT enviada:', producto);

    res.json(producto);
});
//ELIMINAR PRODUCTOS
router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);
    const productos = leerProductos();

    // BUSCAR PRODUCTO
    const indice = productos.findIndex(p => p.id === id);

    if (indice === -1) {
        return res.status(404).json({
            error: 'Producto no encontrado'
        });
    }

    // ELIMINAR PRODUCTO
    const productoEliminado = productos.splice(indice, 1)[0];

    // GUARDAR CAMBIOS
    guardarProductos(productos);

    // NOTIFICACION EN TIEMPO REAL
    const io = req.app.get('io');
    io.emit('productoEliminado', productoEliminado);

    // RESPUESTA DEL SERVIDOR
    res.json({
        mensaje: 'Producto eliminado correctamente'
    });
});
// SUBIR IMAGENES DE LOS PRODUCTOS
router.post('/imagen', upload.single('imagen'), (req, res) => {if (!req.file) {return res.status(400).json({error: 'No se envio ninguna imagen'});}res.status(201).json({mensaje: 'Imagen subida correctamente', archivo: req.file.filename});});
module.exports = router;
