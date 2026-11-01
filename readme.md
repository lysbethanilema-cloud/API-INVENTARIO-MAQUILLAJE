# API de Inventario de Maquillaje

## Descripción
Proyecto académico de una API REST para gestionar un inventario de productos de maquillaje mediante Node.js y Express.

## Tecnologías utilizadas
- Node.js
- Express
- JavaScript
- JSON para persistencia de datos
- Multer para subir imágenes
- Socket.IO para notificaciones en tiempo real

## Funcionalidades
- Consultar todos los productos.
- Consultar un producto por su ID.
- Registrar productos.
- Actualizar productos.
- Eliminar productos.
- Validar los datos ingresados.
- Guardar productos en un archivo JSON.
- Subir imágenes.
- Mostrar notificaciones en tiempo real.

## Instalación y ejecución
1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Instalar las dependencias con `npm install`.
4. Iniciar el servidor con `node index.js`.
5. Abrir `http://localhost:3000` en el navegador.

## Rutas principales
| Método | Ruta | Función |
|---|---|---|
| GET | `/productos` | Consultar productos |
| GET | `/productos/:id` | Consultar un producto |
| POST | `/productos` | Registrar producto |
| PUT | `/productos/:id` | Actualizar producto |
| DELETE | `/productos/:id` | Eliminar producto |
| POST | `/productos/imagen` | Subir una imagen |
| GET | `/tiempo-real` | Ver notificaciones en tiempo real |

## Pruebas
Se realizaron pruebas de las operaciones CRUD, validación de datos, persistencia de productos, subida de imágenes y comunicación en tiempo real.

## Autor del proyecto
Estudiante Elly Anilema