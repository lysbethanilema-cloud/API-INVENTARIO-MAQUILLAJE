const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const productosRoutes = require('./routes/productos.Routes');
app.use(express.json());
app.use('/productos', productosRoutes);
const PORT = 3000;
const archivoProductos = path.join(__dirname, 'productos.json');
const productos = JSON.parse(fs.readFileSync(archivoProductos, 'utf8'));
function guardarProductos() {fs.writeFileSync(archivoProductos, JSON.stringify(productos, null, 2), 'utf8');}
// CONSULTA DE PRODUCTOS 
//app. get('/productos', (req, res) => {res.json(productos);});
// CONSULTA DE PRODUCTOS MEDIANTE LA ID 
// app. get('/productos/:id', (req, res) => {const id = Number(req.params.id);
//     const producto = productos.find(p => p.id == id);
//     if(!producto){
//         return res.status(404).json({error: 'Producto no encontrado'});}
//         res.json(producto);});

// REGISTRO DE NUEVOS PRODUCTOS 
//app.post('/productos', (req, res) => {const {id, nombre, precio} = req.body; if(!Number.isInteger(id) || typeof nombre !== 'string' || !nombre.trim() || typeof precio !== 'number' || !Number.isFinite(precio) || precio < 0){return res.status(400).json({error:'Datos del producto no validos'});} if(productos.some(p => p.id === id)){return res.status(400).json({error:'El ID ya existe'});} const nuevoProducto = {id, nombre, precio}; productos.push(nuevoProducto); guardarProductos(); res.status(201).json(nuevoProducto);});
// ACTUALIZAR PRODUCTOS 
//app.put('/productos/:id', (req, res) => {const id = Number(req.params.id);const producto = productos.find(p => p.id === id); if(!producto){return res.status(404).json({error:'Producto no encontrado'});} producto.nombre = req.body.nombre; producto.precio = req.body.precio; guardarProductos(); res.json(producto);});
// ELIMINAR PRODUCTOS
//app.delete('/productos/:id', (req, res) => {const id = Number(req.params.id);const indice = productos.findIndex(p => p.id === id); if(indice === -1){return res.status(404).json({error:'Producto no encontrado'});} productos.splice(indice, 1); guardarProductos(); res.json({mensaje:'Producto eliminado correctamente'});});

app.get('/', (req, res) => {res.send('Bienvenidos a la API de Inventario de Maquillaje');});
app.listen(PORT, ()  => {console.log('Servidor funcionando en http://localhost:3000');});
