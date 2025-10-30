const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5001; // Puerto diferente para cada proyecto

app.use(cors());
app.use(express.json());

let citas = [];

// Obtener todas las citas
app.get('/citas', (req, res) => {
    res.json(citas);
});

// Agregar nueva cita
app.post('/citas', (req, res) => {
    const nuevaCita = {
        id: Date.now(),
        ...req.body
    };
    citas.push(nuevaCita);
    res.status(201).json(nuevaCita);
});

app.listen(PORT, () => {
    console.log(`Servidor de citas corriendo en http://localhost:${PORT}`);
});