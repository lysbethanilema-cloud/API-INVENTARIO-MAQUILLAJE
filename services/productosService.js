const pool = require('../db');

// CONSULTAR TODOS LOS PRODUCTOS
async function leerProductos() {
    const resultado = await pool.query(
        'SELECT * FROM public.productos ORDER BY id'
    );
    return resultado.rows;
}

// CONSULTAR PRODUCTO POR ID
async function buscarProducto(id) {
    const resultado = await pool.query(
        'SELECT * FROM public.productos WHERE id = $1',
        [id]
    );
    return resultado.rows[0];
}

// REGISTRAR PRODUCTO
async function crearProducto(id, nombre, precio) {
    const resultado = await pool.query(
        `INSERT INTO public.productos (id, nombre, precio)
         VALUES ($1, $2, $3) RETURNING *`,
        [id, nombre, precio]
    );
    return resultado.rows[0];
}

// ACTUALIZAR PRODUCTO
async function actualizarProducto(id, nombre, precio) {
    const resultado = await pool.query(
        `UPDATE public.productos
         SET nombre = $2, precio = $3
         WHERE id = $1 RETURNING *`,
        [id, nombre, precio]
    );
    return resultado.rows[0];
}

// ELIMINAR PRODUCTO
async function eliminarProducto(id) {
    const resultado = await pool.query(
        'DELETE FROM public.productos WHERE id = $1 RETURNING *',
        [id]
    );
    return resultado.rows[0];
}

module.exports = {
    leerProductos,
    buscarProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
};