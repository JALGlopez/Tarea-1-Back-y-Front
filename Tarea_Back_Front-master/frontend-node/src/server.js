require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();

// Mostrar la base de la API
console.log('API_BASE =>', process.env.API_BASE);

// Configuración del motor de vistas EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

// Middlewares para recibir datos en POST
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Archivos estáticos (CSS, JS, imágenes, etc.)
app.use('/public', express.static(path.join(__dirname, '..', 'public')));

// Rutas de la aplicación
app.use('/estudiantes', require('./routes/estudiantes.routes'));
app.use('/tipos-sangre', require('./routes/tipos.routes'));

// Ruta raíz: redirige a /estudiantes
app.get('/', (req, res) => {
    res.redirect('/estudiantes');
});

// Manejo de rutas no encontradas
app.use((req, res, next) => {
    res.status(404).send('Página no encontrada');
});

// Puerto
const PORT = process.env.PORT || 3001; // usa el 3001 para no chocar con el backend
app.listen(PORT, () => console.log(`Frontend Node escuchando en http://localhost:${PORT}`));
