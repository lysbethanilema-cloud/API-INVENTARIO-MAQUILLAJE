require('dotenv').config();
const cors = require('cors');
const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

// CREAR APLICACION EXPRESS
const app = express();

// CREAR SERVIDOR HTTP Y SOCKET.IO
const server = http.createServer(app);
const io = new Server(server);

// IMPORTAR RUTAS
const productosRoutes = require('./routes/productos.Routes');

// CONFIGURAR EXPRESS
app.use(express.json());
app.use(cors({origin: process.env.FRONTEND_URL || 'http://localhost:5173'}))

// PERMITIR ACCESO A LAS IMAGENES
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// CONFIGURAR SOCKET.IO PARA LAS RUTAS
app.set('io', io);

// RUTAS DEL INVENTARIO
app.use('/productos', productosRoutes);

// PAGINA PRINCIPAL
app.get('/', (req, res) => {
    res.send('Bienvenidos a la API de Inventario de Maquillaje');
});

// PAGINA DE TIEMPO REAL
app.get('/tiempo-real', (req, res) => {
    res.sendFile(path.join(__dirname, 'tiempo-real.html'));
});

// COMUNICACION EN TIEMPO REAL
io.on('connection', (socket) => {
    console.log('Un cliente se ha conectado');

    socket.emit(
        'mensaje',
        'Bienvenido al inventario de maquillaje'
    );

    socket.on('disconnect', () => {
        console.log('Un cliente se ha desconectado');
    });
});
// VERIFICAR ESTADO DEL SERVIDOR
app.get('/health', (req, res) => {res.status(200).json({ status: 'OK'})});
// INICIAR SERVIDOR
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log('Servidor funcionando en http://localhost:3000');
});