// ============================================
// BACKEND: API REST con Express
// ============================================

const express = require('express');      // Framework web para Node.js
const cors = require('cors');            // Middleware para permitir conexiones desde el frontend
const bodyParser = require('body-parser'); // Middleware para parsear JSON en las peticiones

const app = express();                   // Creamos la aplicación Express
const PORT = 3001;                       // Puerto donde escuchará el servidor

// --- MIDDLEWARES ---
app.use(cors()); // Permite que React (localhost:5173) se conecte a este servidor
app.use(bodyParser.json()); // Permite recibir datos en formato JSON

// --- BASE DE DATOS SIMULADA (EN MEMORIA) ---
let sensores = [
    { id: 1, nombre: 'Sensor Sala', tipo: 'Temperatura', valor: 24 },
    { id: 2, nombre: 'Sensor Cocina', tipo: 'Humedad', valor: 60 },
    { id: 3, nombre: 'Sensor Jardín', tipo: 'Luz', valor: 85 }
];

// ============================================
// ENDPOINTS DE LA API
// ============================================

// GET - Obtener todos los sensores
app.get('/api/sensores', (req, res) => {
    res.json(sensores);
});

// POST - Crear un nuevo sensor
app.post('/api/sensores', (req, res) => {
    const nuevoSensor = {
        id: Date.now(),
        nombre: req.body.nombre,
        tipo: req.body.tipo,
        valor: Number(req.body.valor)
    };

    sensores.push(nuevoSensor);

    res.status(201).json(nuevoSensor);
});

// DELETE - Eliminar un sensor por ID
app.delete('/api/sensores/:id', (req, res) => {
    const id = parseInt(req.params.id);

    sensores = sensores.filter(sensor => sensor.id !== id);

    res.json({
        mensaje: 'Sensor eliminado correctamente',
        id: id
    });
});

// BONUS: Filtrar sensores por tipo
app.get('/api/sensores/tipo/:tipo', (req, res) => {
    const tipo = req.params.tipo;
    const filtrados = sensores.filter(s => s.tipo === tipo);

    res.json(filtrados);
});

// ============================================
// INICIAR SERVIDOR
// ============================================

app.listen(PORT, () => {
    console.log(`Servidor API corriendo en http://localhost:${PORT}`);
    console.log('Endpoints disponibles:');
    console.log('GET    /api/sensores');
    console.log('POST   /api/sensores');
    console.log('DELETE /api/sensores/:id');
});
