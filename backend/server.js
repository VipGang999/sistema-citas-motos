const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5001;  // ← Asegúrate que sea 5001

app.use(cors());
app.use(express.json());

let citas = [];

app.get('/citas', (req, res) => {
    res.json(citas);
});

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