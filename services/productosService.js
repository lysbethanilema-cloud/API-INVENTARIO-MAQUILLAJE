const fs = require('fs');
const path = require('path');
const archivoProductos = path.join(__dirname, '..', 'productos.json');
const leerProductos = () => JSON.parse(fs.readFileSync(archivoProductos, 'utf8'));
const guardarProductos = (productos) => {fs.writeFileSync(archivoProductos, JSON.stringify(productos, null, 2), 'utf8');};
module.exports = {leerProductos, guardarProductos};
